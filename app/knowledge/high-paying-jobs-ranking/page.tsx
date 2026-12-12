import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "給料が高い仕事ランキング｜全144職種の年収目安を賃金構造基本統計調査から算出、上位20職種とIT職の順位【2026年】";
const DESCRIPTION =
  "厚生労働省の令和7年賃金構造基本統計調査（職種小分類）から、全144職種の年収目安を当サイトで算出しました。1位は航空機操縦士、2位は医師で、IT職ではシステムコンサルタント・設計者が8位です。上位20職種の平均年齢・労働者数も掲載しています。";
const URL = "/knowledge/high-paying-jobs-ranking/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "method", label: "ランキングの算出方法" },
  { id: "top20", label: "給料が高い仕事 上位20職種（当サイト算出）" },
  { id: "it", label: "IT職種は何位か" },
  { id: "distribution", label: "全144職種の年収目安の分布" },
  { id: "points", label: "ランキングから分かること" },
  { id: "notes", label: "数字を読むときの注意点" },
  { id: "all", label: "全144職種のランキング" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "給料が高い仕事の1位は何ですか？",
    a: "厚生労働省の令和7年賃金構造基本統計調査（一般労働者・企業規模10人以上・男女計）の職種（小分類）別の値から、「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で当サイトが算出した年収目安では、1位は航空機操縦士（1,631.8万円）、2位は医師（1,512.2万円）、3位はその他の経営・金融・保険専門職業従事者（1,134.6万円）でした。航空機操縦士は推計労働者数が8,350人と少なく、値が振れやすい点にご注意ください。",
  },
  {
    q: "ITエンジニアの職種は何位ですか？",
    a: "同じ算出方法で全144職種を並べると、システムコンサルタント・設計者が8位（889.0万円）、その他の情報処理・通信技術者が32位（609.8万円）、ソフトウェア作成者が44位（578.5万円）でした。3職種とも、全職種計の年収目安（545.6万円）を上回っています。",
  },
  {
    q: "年収目安が1,000万円を超える職種はいくつありますか？",
    a: "当サイトの算出では、年収目安が1,000万円以上の職種は144職種のうち5職種（航空機操縦士、医師、その他の経営・金融・保険専門職業従事者、大学教授（高専含む）、歯科医師）でした。800万円以上では11職種、600万円以上では34職種です。",
  },
  {
    q: "年収目安は実際の年収と同じですか？",
    a: "同じではありません。賃金構造基本統計調査は年収そのものを公表していないため、2025年6月分の「きまって支給する現金給与額」（残業代を含む月の給与）を12倍し、2024年1〜12月の「年間賞与その他特別給与額」を加えた目安を当サイトで算出しています。月によって残業代が変わる場合や、賞与の支給実績が年ごとに変わる場合は、実際の年収と差が出ます。また、平均値のため、多くの人が受け取っている額より高めに出る可能性があります。",
  },
  {
    q: "比較に使っている全職種計の545.6万円はどのように算出していますか？",
    a: "本記事の545.6万円は、同じ調査の産業大分類 第1表「産業計」（民営事業所・企業規模計10人以上・男女計・学歴計）の値（きまって支給する現金給与額370.5千円、年間賞与その他特別給与額1,009.6千円）から当サイトが算出したものです。職種第1表の144職種と「不詳」の労働者数を合計すると、産業計の労働者数（2,892,371十人）と一致することを当サイトで確認しています。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

const IT_NAMES = ["システムコンサルタント・設計者", "その他の情報処理・通信技術者", "ソフトウェア作成者"];

// 厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表（statInfId=000040421116）
// シート「男女計、男、女」11〜154行（男女計）の企業規模計（10人以上）の欄（D・E・H・J・K列）
// 年収目安（万円）＝（きまって支給する現金給与額×12＋年間賞与その他特別給与額）÷10（当サイト算出、小数第2位を四捨五入）
// 労働者数は統計表の値（十人単位）を10倍して人に換算。small は推計労働者数1万人未満
const top20 = [
  { rank: 1, name: "航空機操縦士", annual: "1,631.8", kimatte: "1,226.1", bonus: "1,604.3", age: "39.7", tenure: "12.8", workers: "8,350", small: true },
  { rank: 2, name: "医師", annual: "1,512.2", kimatte: "1,163.2", bonus: "1,164.1", age: "45.7", tenure: "7.8", workers: "145,170", small: false },
  { rank: 3, name: "その他の経営・金融・保険専門職業従事者", annual: "1,134.6", kimatte: "742.6", bonus: "2,435.2", age: "39.4", tenure: "6.9", workers: "63,150", small: false },
  { rank: 4, name: "大学教授（高専含む）", annual: "1,082.6", kimatte: "667.8", bonus: "2,812.8", age: "57.5", tenure: "16.0", workers: "69,370", small: false },
  { rank: 5, name: "歯科医師", annual: "1,062.7", kimatte: "849.9", bonus: "428.1", age: "39.6", tenure: "6.0", workers: "11,240", small: false },
  { rank: 6, name: "法務従事者", annual: "981.1", kimatte: "628.8", bonus: "2,265.5", age: "46.5", tenure: "12.6", workers: "7,230", small: true },
  { rank: 7, name: "管理的職業従事者", annual: "966.8", kimatte: "599.7", bonus: "2,471.2", age: "51.5", tenure: "22.6", workers: "1,758,300", small: false },
  { rank: 8, name: "システムコンサルタント・設計者", annual: "889.0", kimatte: "542.1", bonus: "2,385.2", age: "38.3", tenure: "11.9", workers: "174,140", small: false },
  { rank: 9, name: "大学准教授（高専含む）", annual: "876.4", kimatte: "555.9", bonus: "2,093.5", age: "49.3", tenure: "11.2", workers: "41,450", small: false },
  { rank: 10, name: "公認会計士，税理士", annual: "810.8", kimatte: "571.3", bonus: "1,252.5", age: "42.2", tenure: "8.5", workers: "26,640", small: false },
  { rank: 11, name: "研究者", annual: "802.0", kimatte: "517.0", bonus: "1,816.1", age: "42.5", tenure: "12.5", workers: "181,620", small: false },
  { rank: 12, name: "企画事務員", annual: "736.8", kimatte: "464.5", bonus: "1,794.1", age: "43.0", tenure: "14.4", workers: "492,930", small: false },
  { rank: 13, name: "小・中学校教員", annual: "735.2", kimatte: "461.4", bonus: "1,814.9", age: "42.2", tenure: "12.3", workers: "25,140", small: false },
  { rank: 14, name: "輸送用機器技術者", annual: "725.4", kimatte: "447.6", bonus: "1,882.3", age: "41.4", tenure: "15.8", workers: "193,700", small: false },
  { rank: 15, name: "鉄道運転従事者", annual: "719.1", kimatte: "463.6", bonus: "1,628.3", age: "41.0", tenure: "19.5", workers: "34,050", small: false },
  { rank: 16, name: "大学講師・助教（高専含む）", annual: "712.2", kimatte: "488.9", bonus: "1,255.0", age: "41.6", tenure: "7.0", workers: "58,690", small: false },
  { rank: 17, name: "発電員，変電員", annual: "707.2", kimatte: "463.7", bonus: "1,508.1", age: "42.3", tenure: "16.5", workers: "21,030", small: false },
  { rank: 18, name: "電気・電子・電気通信技術者（通信ネットワーク技術者を除く）", annual: "703.9", kimatte: "448.6", bonus: "1,656.2", age: "42.1", tenure: "15.1", workers: "334,680", small: false },
  { rank: 19, name: "獣医師", annual: "680.5", kimatte: "497.2", bonus: "838.7", age: "38.7", tenure: "9.6", workers: "4,500", small: true },
  { rank: 20, name: "建築技術者", annual: "679.0", kimatte: "456.2", bonus: "1,316.1", age: "43.4", tenure: "12.9", workers: "373,320", small: false },
];

// IT職種と全職種計（産業計）の比較。順位は全144職種中。単位：千円・歳・年・人
// 全職種計：産業大分類 第1表「産業計」（民営事業所）13行 H・I・J・K列（statInfId=000040420843）
const itRows = [
  { name: "システムコンサルタント・設計者", rank: "8位", kimatte: "542.1", shoteinai: "506.8", bonus: "2,385.2", annual: "8,890.4", ratio: "1.63", age: "38.3", tenure: "11.9", workers: "174,140" },
  { name: "その他の情報処理・通信技術者", rank: "32位", kimatte: "415.8", shoteinai: "379.1", bonus: "1,108.0", annual: "6,097.6", ratio: "1.12", age: "42.2", tenure: "12.1", workers: "214,820" },
  { name: "ソフトウェア作成者", rank: "44位", kimatte: "390.8", shoteinai: "356.8", bonus: "1,095.1", annual: "5,784.7", ratio: "1.06", age: "37.1", tenure: "9.9", workers: "817,860" },
  { name: "全職種計（産業計）", rank: "－", kimatte: "370.5", shoteinai: "340.6", bonus: "1,009.6", annual: "5,455.6", ratio: "1.00", age: "44.4", tenure: "12.7", workers: "28,923,710" },
];

// 全144職種（当サイト算出、gen_ts.py で ranking-all.csv から生成）
const allRows = [
  { rank: 1, name: "航空機操縦士", annual: "1,631.8", workers: "8,350" },
  { rank: 2, name: "医師", annual: "1,512.2", workers: "145,170" },
  { rank: 3, name: "その他の経営・金融・保険専門職業従事者", annual: "1,134.6", workers: "63,150" },
  { rank: 4, name: "大学教授（高専含む）", annual: "1,082.6", workers: "69,370" },
  { rank: 5, name: "歯科医師", annual: "1,062.7", workers: "11,240" },
  { rank: 6, name: "法務従事者", annual: "981.1", workers: "7,230" },
  { rank: 7, name: "管理的職業従事者", annual: "966.8", workers: "1,758,300" },
  { rank: 8, name: "システムコンサルタント・設計者", annual: "889.0", workers: "174,140" },
  { rank: 9, name: "大学准教授（高専含む）", annual: "876.4", workers: "41,450" },
  { rank: 10, name: "公認会計士，税理士", annual: "810.8", workers: "26,640" },
  { rank: 11, name: "研究者", annual: "802.0", workers: "181,620" },
  { rank: 12, name: "企画事務員", annual: "736.8", workers: "492,930" },
  { rank: 13, name: "小・中学校教員", annual: "735.2", workers: "25,140" },
  { rank: 14, name: "輸送用機器技術者", annual: "725.4", workers: "193,700" },
  { rank: 15, name: "鉄道運転従事者", annual: "719.1", workers: "34,050" },
  { rank: 16, name: "大学講師・助教（高専含む）", annual: "712.2", workers: "58,690" },
  { rank: 17, name: "発電員，変電員", annual: "707.2", workers: "21,030" },
  { rank: 18, name: "電気・電子・電気通信技術者（通信ネットワーク技術者を除く）", annual: "703.9", workers: "334,680" },
  { rank: 19, name: "獣医師", annual: "680.5", workers: "4,500" },
  { rank: 20, name: "建築技術者", annual: "679.0", workers: "373,320" },
  { rank: 21, name: "金融営業職業従事者", annual: "674.4", workers: "153,610" },
  { rank: 22, name: "著述家，記者，編集者", annual: "673.1", workers: "43,770" },
  { rank: 23, name: "高等学校教員", annual: "666.1", workers: "79,050" },
  { rank: 24, name: "販売類似職業従事者", annual: "664.5", workers: "88,650" },
  { rank: 25, name: "その他の営業職業従事者", annual: "660.7", workers: "907,410" },
  { rank: 26, name: "機械器具・通信・システム営業職業従事者（自動車を除く）", annual: "659.4", workers: "236,130" },
  { rank: 27, name: "機械技術者", annual: "659.0", workers: "395,820" },
  { rank: 28, name: "化学技術者", annual: "641.7", workers: "71,110" },
  { rank: 29, name: "電気工事従事者", annual: "628.1", workers: "219,610" },
  { rank: 30, name: "土木技術者", annual: "625.0", workers: "308,050" },
  { rank: 31, name: "他に分類されない技術者", annual: "611.9", workers: "145,290" },
  { rank: 32, name: "その他の情報処理・通信技術者", annual: "609.8", workers: "214,820" },
  { rank: 33, name: "金属技術者", annual: "606.9", workers: "36,640" },
  { rank: 34, name: "船内・沿岸荷役従事者", annual: "601.2", workers: "32,340" },
  { rank: 35, name: "その他の機械整備・修理従事者", annual: "598.0", workers: "51,090" },
  { rank: 36, name: "自動車組立従事者", annual: "591.7", workers: "307,650" },
  { rank: 37, name: "秘書", annual: "591.6", workers: "16,300" },
  { rank: 38, name: "製銑・製鋼・非鉄金属製錬従事者", annual: "587.5", workers: "136,980" },
  { rank: 39, name: "クレーン・ウインチ運転従事者", annual: "586.7", workers: "16,200" },
  { rank: 40, name: "自動車営業職業従事者", annual: "585.7", workers: "109,530" },
  { rank: 41, name: "他に分類されない専門的職業従事者", annual: "583.3", workers: "153,120" },
  { rank: 42, name: "車掌", annual: "583.2", workers: "22,430" },
  { rank: 43, name: "運輸・郵便事務従事者", annual: "579.7", workers: "232,100" },
  { rank: 44, name: "ソフトウェア作成者", annual: "578.5", workers: "817,860" },
  { rank: 45, name: "航空機客室乗務員", annual: "572.5", workers: "11,300" },
  { rank: 46, name: "はん用・生産用・業務用機械器具・電気機械器具整備・修理従事者", annual: "571.2", workers: "135,180" },
  { rank: 47, name: "薬剤師", annual: "566.8", workers: "94,850" },
  { rank: 48, name: "助産師", annual: "566.7", workers: "20,410" },
  { rank: 49, name: "その他の商品販売従事者", annual: "557.6", workers: "128,010" },
  { rank: 50, name: "診療放射線技師", annual: "556.5", workers: "62,540" },
  { rank: 51, name: "保健師", annual: "551.4", workers: "15,060" },
  { rank: 52, name: "化学製品製造従事者", annual: "550.0", workers: "213,030" },
  { rank: 53, name: "外勤事務従事者", annual: "547.0", workers: "12,810" },
  { rank: 54, name: "宗教家", annual: "546.1", workers: "7,540" },
  { rank: 55, name: "音楽家，舞台芸術家", annual: "544.0", workers: "31,660" },
  { rank: 56, name: "生産関連事務従事者", annual: "543.6", workers: "478,820" },
  { rank: 57, name: "測量技術者", annual: "543.0", workers: "30,250" },
  { rank: 58, name: "総合事務員", annual: "541.4", workers: "1,277,030" },
  { rank: 59, name: "保険営業職業従事者", annual: "540.6", workers: "247,610" },
  { rank: 60, name: "デザイナー", annual: "539.6", workers: "91,450" },
  { rank: 61, name: "その他の一般事務従事者", annual: "528.7", workers: "950,670" },
  { rank: 62, name: "庶務・人事事務員", annual: "525.2", workers: "787,910" },
  { rank: 63, name: "営業・販売事務従事者", annual: "525.1", workers: "931,000" },
  { rank: 64, name: "看護師", annual: "524.7", workers: "903,060" },
  { rank: 65, name: "配管従事者", annual: "523.1", workers: "93,010" },
  { rank: 66, name: "機械検査従事者", annual: "522.8", workers: "72,670" },
  { rank: 67, name: "はん用・生産用・業務用機械器具組立従事者", annual: "522.5", workers: "131,800" },
  { rank: 68, name: "会計事務従事者", annual: "512.2", workers: "466,030" },
  { rank: 69, name: "鋳物製造・鍛造従事者", annual: "507.5", workers: "61,240" },
  { rank: 70, name: "営業用大型貨物自動車運転者", annual: "507.2", workers: "471,570" },
  { rank: 71, name: "鉄工，製缶従事者", annual: "506.6", workers: "58,020" },
  { rank: 72, name: "自動車整備・修理従事者", annual: "503.8", workers: "210,280" },
  { rank: 73, name: "その他の教員", annual: "502.6", workers: "73,740" },
  { rank: 74, name: "画工，塗装・看板制作従事者", annual: "497.7", workers: "55,570" },
  { rank: 75, name: "美術家，写真家，映像撮影者", annual: "492.2", workers: "16,950" },
  { rank: 76, name: "建設・さく井機械運転従事者", annual: "487.9", workers: "36,810" },
  { rank: 77, name: "大工", annual: "485.5", workers: "19,310" },
  { rank: 78, name: "金属工作機械作業従事者", annual: "483.9", workers: "290,010" },
  { rank: 79, name: "臨床検査技師", annual: "482.0", workers: "90,710" },
  { rank: 80, name: "製図その他生産関連・生産類似作業従事者", annual: "470.9", workers: "99,740" },
  { rank: 81, name: "他に分類されない輸送従事者", annual: "470.1", workers: "66,680" },
  { rank: 82, name: "窯業・土石製品製造従事者", annual: "467.6", workers: "104,910" },
  { rank: 83, name: "その他の建設従事者", annual: "466.9", workers: "137,860" },
  { rank: 84, name: "その他の製品製造・加工処理従事者（金属製品）", annual: "465.3", workers: "256,190" },
  { rank: 85, name: "製品検査従事者（金属製品）", annual: "460.5", workers: "104,640" },
  { rank: 86, name: "歯科技工士", annual: "458.6", workers: "7,520" },
  { rank: 87, name: "ゴム・プラスチック製品製造従事者", annual: "458.2", workers: "255,120" },
  { rank: 88, name: "金属プレス従事者", annual: "458.1", workers: "98,480" },
  { rank: 89, name: "印刷・製本従事者", annual: "457.9", workers: "126,350" },
  { rank: 90, name: "その他の機械組立従事者", annual: "457.5", workers: "63,980" },
  { rank: 91, name: "金属溶接・溶断従事者", annual: "454.7", workers: "94,250" },
  { rank: 92, name: "板金従事者", annual: "454.2", workers: "46,320" },
  { rank: 93, name: "その他の保健医療従事者", annual: "454.1", workers: "76,920" },
  { rank: 94, name: "バス運転者", annual: "453.1", workers: "96,280" },
  { rank: 95, name: "その他の定置・建設機械運転従事者", annual: "452.3", workers: "117,890" },
  { rank: 96, name: "タクシー運転者", annual: "450.8", workers: "170,210" },
  { rank: 97, name: "営業用貨物自動車運転者（大型車を除く）", annual: "448.6", workers: "451,640" },
  { rank: 98, name: "金属彫刻・表面処理従事者", annual: "448.5", workers: "51,000" },
  { rank: 99, name: "電気機械器具組立従事者", annual: "446.1", workers: "344,630" },
  { rank: 100, name: "理学療法士，作業療法士，言語聴覚士，視能訓練士", annual: "443.6", workers: "279,650" },
  { rank: 101, name: "幼稚園教員，保育教諭", annual: "442.6", workers: "185,370" },
  { rank: 102, name: "個人教師", annual: "442.0", workers: "33,500" },
  { rank: 103, name: "その他の社会福祉専門職業従事者", annual: "441.7", workers: "229,150" },
  { rank: 104, name: "介護支援専門員（ケアマネージャー）", annual: "441.3", workers: "94,150" },
  { rank: 105, name: "ダム・トンネル掘削従事者，採掘従事者", annual: "439.3", workers: "6,320" },
  { rank: 106, name: "土木従事者，鉄道線路工事従事者", annual: "435.2", workers: "184,910" },
  { rank: 107, name: "木・紙製品製造従事者", annual: "434.2", workers: "161,960" },
  { rank: 108, name: "その他の自動車運転従事者", annual: "431.4", workers: "13,380" },
  { rank: 109, name: "自家用貨物自動車運転者", annual: "430.2", workers: "60,850" },
  { rank: 110, name: "事務用機器操作員", annual: "428.8", workers: "55,160" },
  { rank: 111, name: "保育士", annual: "427.6", workers: "291,510" },
  { rank: 112, name: "准看護師", annual: "427.5", workers: "122,920" },
  { rank: 113, name: "製品検査従事者（金属製品を除く）", annual: "421.2", workers: "101,920" },
  { rank: 114, name: "建設躯体工事従事者", annual: "414.5", workers: "94,790" },
  { rank: 115, name: "その他の製品製造・加工処理従事者（金属製品を除く）", annual: "410.6", workers: "163,910" },
  { rank: 116, name: "電話応接事務員", annual: "407.0", workers: "206,690" },
  { rank: 117, name: "その他の運搬従事者", annual: "406.5", workers: "605,160" },
  { rank: 118, name: "栄養士", annual: "404.0", workers: "105,330" },
  { rank: 119, name: "その他のサービス職業従事者", annual: "402.7", workers: "221,720" },
  { rank: 120, name: "清掃員（ビル・建物を除く），廃棄物処理従事者", annual: "398.6", workers: "136,040" },
  { rank: 121, name: "食料品・飲料・たばこ製造従事者", annual: "396.7", workers: "726,160" },
  { rank: 122, name: "歯科衛生士", annual: "396.0", workers: "54,510" },
  { rank: 123, name: "娯楽場等接客員", annual: "390.0", workers: "171,870" },
  { rank: 124, name: "理容・美容師", annual: "388.5", workers: "49,670" },
  { rank: 125, name: "介護職員（医療・福祉施設等）", annual: "388.0", workers: "1,165,930" },
  { rank: 126, name: "販売店員", annual: "384.8", workers: "1,224,470" },
  { rank: 127, name: "訪問介護従事者", annual: "381.9", workers: "83,920" },
  { rank: 128, name: "警備員", annual: "379.9", workers: "246,250" },
  { rank: 129, name: "飲食物調理従事者", annual: "379.1", workers: "439,320" },
  { rank: 130, name: "飲食物給仕従事者", annual: "371.0", workers: "198,130" },
  { rank: 130, name: "乗用自動車運転者（タクシー運転者を除く）", annual: "371.0", workers: "41,740" },
  { rank: 132, name: "居住施設・ビル等管理人", annual: "370.1", workers: "43,590" },
  { rank: 133, name: "身の回り世話従事者", annual: "362.4", workers: "85,530" },
  { rank: 134, name: "農林漁業従事者", annual: "360.8", workers: "43,490" },
  { rank: 135, name: "美容サービス・浴場従事者（美容師を除く）", annual: "353.9", workers: "25,240" },
  { rank: 136, name: "他に分類されない運搬・清掃・包装等従事者", annual: "353.6", workers: "144,790" },
  { rank: 137, name: "受付・案内事務員", annual: "353.4", workers: "101,540" },
  { rank: 138, name: "その他の保健医療サービス職業従事者", annual: "351.9", workers: "32,340" },
  { rank: 139, name: "看護助手", annual: "337.1", workers: "108,620" },
  { rank: 140, name: "包装従事者", annual: "336.6", workers: "73,780" },
  { rank: 141, name: "その他の保安職業従事者", annual: "335.3", workers: "50,110" },
  { rank: 142, name: "紡織・衣服・繊維製品製造従事者", annual: "319.4", workers: "114,000" },
  { rank: 143, name: "クリーニング職，洗張職", annual: "298.3", workers: "30,580" },
  { rank: 144, name: "ビル・建物清掃員", annual: "297.4", workers: "144,900" },
];

// 年収目安の帯別の職種数と推計労働者数（当サイト集計、全144職種）
const bandRows = [
  { band: "1,000万円以上", count: 5, workers: "297,280" },
  { band: "800万円以上1,000万円未満", count: 6, workers: "2,189,380" },
  { band: "700万円以上800万円未満", count: 7, workers: "1,160,220" },
  { band: "600万円以上700万円未満", count: 16, workers: "3,310,120" },
  { band: "500万円以上600万円未満", count: 39, workers: "9,931,810" },
  { band: "400万円以上500万円未満", count: 46, workers: "6,498,320" },
  { band: "400万円未満", count: 25, workers: "5,536,520" },
];

export default function HighPayingJobsRankingPage() {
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
          { name: "給料が高い仕事ランキング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          給料が高い仕事ランキング｜全144職種の年収目安を賃金構造基本統計調査から算出、上位20職種とIT職の順位
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】給料が高い仕事の上位</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の令和7年賃金構造基本統計調査の職種（小分類）別の値から当サイトが年収目安を算出すると、1位は航空機操縦士（1,631.8万円）、2位は医師（1,512.2万円）、3位はその他の経営・金融・保険専門職業従事者（1,134.6万円）でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・年収目安は「きまって支給する現金給与額×12＋年間賞与その他特別給与額」で算出しています（一般労働者・企業規模10人以上・男女計）</li>
              <li>・IT職では、システムコンサルタント・設計者が144職種中8位（889.0万円）、その他の情報処理・通信技術者が32位（609.8万円）、ソフトウェア作成者が44位（578.5万円）です</li>
              <li>・全職種計の年収目安は545.6万円で、これを上回る職種は144職種のうち54職種でした。航空機操縦士など推計労働者数が1万人未満の職種は、値が振れやすい点にご注意ください</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、厚生労働省の賃金構造基本統計調査（令和7年調査、2026年3月24日公表）の統計表のうち、職種（小分類）別の月給と賞与を掲載した「職種 第1表」（Excel形式の原本）を当サイトで取得し、掲載されている144職種すべての年収目安を同じ式で算出して順位を付けました。上位20職種は平均年齢・平均勤続年数・推計労働者数とあわせて掲載し、ITエンジニアに関係の深い職種の順位も示しています。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          IT職種どうしの年収の違いは<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link>、ソフトウェア作成者の賃金を他の技術者と年齢別に比べた結果は<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "厚生労働省 令和7年賃金構造基本統計調査 一般労働者 職種 第1表",
            "厚生労働省 令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表",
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

        <section id="method" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ランキングの算出方法</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            賃金構造基本統計調査は、企業規模10人以上の事業所を対象に、2025年6月分の月給と、2024年1〜12月の1年間に支給された賞与などを調べた調査です。職種別の年収は公表されていないため、当サイトでは次の式で年収の目安を算出しています。
          </p>
          <p className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-700 mb-4">
            年収目安（当サイト算出）＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>使用した表：一般労働者 職種 第1表「職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」</li>
            <li>使用した欄：男女計・企業規模計（10人以上）。短時間労働者は含みません</li>
            <li>対象の職種：表に掲載された職種（小分類）144職種すべて（「不詳」を除く）。職種名は統計表の表記のままです</li>
            <li>「きまって支給する現金給与額」は残業代（超過労働給与額）を含む6月分の給与、「所定内給与額」はそこから残業代などを除いた額で、いずれも税金や社会保険料を差し引く前の額です</li>
            <li>労働者数は統計表の値（十人単位）を10倍して人数に換算した推計値です</li>
            <li>比較に用いた「全職種計」は、産業大分類 第1表「産業計」（民営事業所・男女計・学歴計・企業規模計10人以上）の値から同じ式で算出しました。職種第1表の144職種と「不詳」の労働者数の合計は、産業計の労働者数（2,892,371十人）と一致しています（当サイト確認）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            144職種分の算出は、統計表のExcelファイルを読み込むスクリプトで行い、ソフトウェア作成者（きまって支給する現金給与額390.8千円、所定内給与額356.8千円、年間賞与その他特別給与額1,095.1千円）など当サイトの既存記事で用いている値と一致することを確認しています。
          </p>
        </section>

        <section id="top20" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">給料が高い仕事 上位20職種（当サイト算出）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            全144職種の年収目安を高い順に並べた上位20職種です。IT職種の行には色を付けています。職種名の後の「※」は、推計労働者数が1万人未満の職種です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={thr}>順位</th>
                  <th className={th}>職種（小分類）</th>
                  <th className={thr}>年収目安（万円）</th>
                  <th className={thr}>きまって支給する現金給与額（月・千円）</th>
                  <th className={thr}>年間賞与その他特別給与額（千円）</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>平均勤続年数（年）</th>
                  <th className={thr}>労働者数（推計・人）</th>
                </tr>
              </thead>
              <tbody>
                {top20.map((r) => (
                  <tr key={r.name} className={IT_NAMES.includes(r.name) ? "bg-petrol-soft font-medium" : ""}>
                    <td className={tdr}>{r.rank}</td>
                    <td className={td}>{r.name}{r.small ? "※" : ""}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.age}</td>
                    <td className={tdr}>{r.tenure}</td>
                    <td className={tdr}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表（男女計・企業規模計10人以上）（e-Stat、2026年12月12日取得）。年収目安・順位・労働者数（人換算）は当サイトが算出したもので、統計表に掲載された値ではありません。※は推計労働者数1万人未満の職種です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上位2職種は、月給（きまって支給する現金給与額）が100万円を超える点で他の職種と大きく異なります。航空機操縦士は月122万6,100円、医師は月116万3,200円で、年収目安に占める賞与の割合はそれぞれ約9.8%、約7.7%でした（当サイト算出）。一方、3位のその他の経営・金融・保険専門職業従事者、4位の大学教授（高専含む）、7位の管理的職業従事者、8位のシステムコンサルタント・設計者は、年間賞与その他特別給与額が238万〜282万円で、年収目安の2割を超えています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            上位20職種の推計労働者数の合計は約402万人で、うち約176万人は管理的職業従事者です。航空機操縦士（8,350人）、法務従事者（7,230人）、獣医師（4,500人）は1万人未満で、調査の標本も少ないとみられ、調査年によって順位が入れ替わる可能性があります。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">IT職種は何位か</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            職種（小分類）のうち、情報処理・通信の技術者に当たるのは「システムコンサルタント・設計者」「ソフトウェア作成者」「その他の情報処理・通信技術者」の3職種です。次の表は、3職種の値と全144職種中の順位を、全職種計と並べたものです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>職種（小分類）</th>
                  <th className={thr}>順位</th>
                  <th className={thr}>きまって支給する現金給与額（月）</th>
                  <th className={thr}>所定内給与額（月）</th>
                  <th className={thr}>年間賞与その他特別給与額</th>
                  <th className={thr}>年収目安（当サイト算出）</th>
                  <th className={thr}>全職種計との比</th>
                  <th className={thr}>平均年齢（歳）</th>
                  <th className={thr}>平均勤続年数（年）</th>
                  <th className={thr}>労働者数（推計・人）</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.name} className={r.name.startsWith("全職種計") ? "bg-slate-50" : ""}>
                    <td className={td}>{r.name}</td>
                    <td className={tdr}>{r.rank}</td>
                    <td className={tdr}>{r.kimatte}</td>
                    <td className={tdr}>{r.shoteinai}</td>
                    <td className={tdr}>{r.bonus}</td>
                    <td className={tdr}>{r.annual}</td>
                    <td className={tdr}>{r.ratio}</td>
                    <td className={tdr}>{r.age}</td>
                    <td className={tdr}>{r.tenure}</td>
                    <td className={tdr}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">金額の単位：千円。出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表、産業大分類 第1表「産業計」（民営事業所・男女計・学歴計）、いずれも企業規模計10人以上（e-Stat、2026年12月12日取得）。年収目安・順位・全職種計との比は当サイト算出です。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            システムコンサルタント・設計者は、平均年齢が38.3歳で、上位10職種の中で最も若い職種です。年間賞与その他特別給与額（238万5,200円）は所定内給与額の約4.7か月分で、上位20職種の中では輸送用機器技術者（約4.8か月分）に次いで大きい比率でした（当サイト算出）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            ソフトウェア作成者は推計労働者数が約81.8万人とIT3職種の中で最も多く、全職種計の約1.06倍にとどまります。平均年齢は37.1歳で、全職種計（44.4歳）より7歳ほど若い集団である点も、平均値が伸びにくい要因の一つと考えられます。3職種を推計労働者数で加重平均した年収目安は628.9万円（当サイト算出）で、全職種計の約1.15倍でした。なお、IT関連の営業職である「機械器具・通信・システム営業職業従事者（自動車を除く）」は26位（659.4万円）です。
          </p>
        </section>

        <section id="distribution" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">全144職種の年収目安の分布</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            全144職種を年収目安の帯ごとに数え、それぞれの帯に含まれる推計労働者数を合計しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年収目安の帯</th>
                  <th className={thr}>職種数</th>
                  <th className={thr}>労働者数（推計・人）</th>
                </tr>
              </thead>
              <tbody>
                {bandRows.map((r) => (
                  <tr key={r.band}>
                    <td className={td}>{r.band}</td>
                    <td className={tdr}>{r.count}</td>
                    <td className={tdr}>{r.workers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">当サイト集計（職種 第1表の男女計・企業規模計10人以上から算出した年収目安を帯に分けたもの。「不詳」60十人を除く）。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            職種の数で見ると、144職種の中央値は約503.2万円（72位と73位の平均、当サイト算出）で、500万円台と400万円台に85職種が集まっています。年収目安が800万円以上の11職種で働く人は推計約249万人で、労働者全体の約8.6%です。
          </p>
        </section>

        <section id="points" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">ランキングから分かること</h2>
          <h3 className="text-lg font-bold text-slate-800 mb-2">上位は医療・航空の資格職と、賞与の大きい専門職・管理職です</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            上位5職種のうち、航空機操縦士・医師・歯科医師は月給の水準が特に高く、賞与の割合は1割未満でした。これに対し、その他の経営・金融・保険専門職業従事者や大学教授（高専含む）、管理的職業従事者は、賞与が年収目安の2割以上を占めています。同じ「給料が高い仕事」でも、月給が高い職種と賞与が大きい職種に分かれることが表から読み取れます。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">IT職は「設計・コンサルティング」の職種が上位に入ります</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            IT3職種のうち上位20職種に入るのはシステムコンサルタント・設計者のみで、ソフトウェア作成者との年収目安の差は310.6万円でした。設計・コンサルティングを担う職種の平均が、プログラミングを中心とする職種の平均を大きく上回ることは統計表から確認できます。ただし、職種の分類は本人の仕事内容によるもので、年齢・役職・勤務先の規模の違いも含んだ平均である点にご注意ください。
          </p>
          <h3 className="text-lg font-bold text-slate-800 mb-2">技術職は上位30職種の中に多く含まれます</h3>
          <p className="text-slate-600 leading-relaxed">
            上位30職種には、輸送用機器技術者（14位）、電気・電子・電気通信技術者（通信ネットワーク技術者を除く）（18位）、建築技術者（20位）、機械技術者（27位）、化学技術者（28位）、土木技術者（30位）など技術者の職種が多く入っています。これらの平均勤続年数は12.9〜15.8年で、全職種計（12.7年）を上回っています。
          </p>
        </section>

        <section id="notes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">数字を読むときの注意点</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1">
            <li>年収目安は当サイトの算出値です：賃金構造基本統計調査は年収を公表していないため、6月分の月給の12倍に前年1年間の賞与を足した目安を示しています。月給は2025年6月分、賞与は2024年1〜12月の支給額で、時点が異なります</li>
            <li>平均値です：一部の高い年収が平均を押し上げるため、多くの人が受け取っている額は平均より低い可能性があります。職種 第1表には中央値の掲載はありません</li>
            <li>労働者数が少ない職種は値が振れやすくなります：推計労働者数が1万人未満の職種（航空機操縦士・法務従事者・獣医師など6職種）は、調査の標本も少ないとみられ、年によって値や順位が大きく変わる可能性があります</li>
            <li>職種の範囲：本調査は企業規模10人以上の事業所に雇用される労働者が対象で、個人で開業している医師・弁護士などの自営業者は含まれません。また、職種の名称が同じでも、統計表の値は本調査の対象となった事業所で働く人の平均です。たとえば小・中学校教員の推計労働者数は約2.5万人と少なく、教員全体の平均として読むことは避けてください</li>
            <li>額面の金額です：いずれも税金や社会保険料を差し引く前の額です。月給の水準は<Link href="/knowledge/average-monthly-income/" className="text-blue-600 hover:underline">平均月収</Link>、手取りの目安は<Link href="/knowledge/take-home-500man/" className="text-blue-600 hover:underline">年収500万円の手取り</Link>などで計算しています</li>
            <li>令和7年調査の値です：次回（令和8年調査）の公表後は、順位が変わる可能性があります</li>
          </ul>
        </section>

        <section id="all" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">全144職種のランキング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            上位20職種以外も含め、全144職種の年収目安と推計労働者数を掲載します。算出方法は上位20職種の表と同じです。年収目安が同じ値（千円単位で小数第1位まで一致）の職種は同順位としています。
          </p>
          <details className="group border border-slate-200 rounded-lg overflow-hidden">
            <summary className="flex items-center justify-between cursor-pointer px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors font-medium text-sm text-slate-800">
              <span>全144職種の一覧を表示する</span>
              <span className="ml-4 text-slate-400 group-open:rotate-180 transition-transform">&#9662;</span>
            </summary>
            <div className="overflow-x-auto p-3">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className={thr}>順位</th>
                    <th className={th}>職種（小分類）</th>
                    <th className={thr}>年収目安（万円）</th>
                    <th className={thr}>労働者数（推計・人）</th>
                  </tr>
                </thead>
                <tbody>
                  {allRows.map((r) => (
                    <tr key={r.name} className={IT_NAMES.includes(r.name) ? "bg-petrol-soft font-medium" : ""}>
                      <td className={tdr}>{r.rank}</td>
                      <td className={td}>{r.name}</td>
                      <td className={tdr}>{r.annual}</td>
                      <td className={tdr}>{r.workers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <p className="text-xs text-slate-500 mt-2">出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表（男女計・企業規模計10人以上）（e-Stat、2026年12月12日取得）。年収目安・順位・労働者数（人換算）は当サイト算出です。</p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>IT職種どうしの年収比較：<Link href="/salary/job-type-salary/" className="text-blue-600 hover:underline">職種別のエンジニア年収</Link></li>
            <li>ソフトウェア作成者と他の技術者の比較：<Link href="/knowledge/engineer-low-salary/" className="text-blue-600 hover:underline">エンジニアの給料は安いのか</Link></li>
            <li>年齢別・男女別の月給：<Link href="/knowledge/average-monthly-income/" className="text-blue-600 hover:underline">平均月収</Link></li>
            <li>賞与の水準：<Link href="/knowledge/bonus-average/" className="text-blue-600 hover:underline">ボーナスの平均</Link></li>
            <li>金融業界のIT職の賃金：<Link href="/knowledge/finance-se-salary/" className="text-blue-600 hover:underline">金融系SEの年収</Link></li>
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
            <li>厚生労働省「令和7年賃金構造基本統計調査 結果の概況」（2026年3月24日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/index.html</a></li>
            <li>厚生労働省「令和7年賃金構造基本統計調査 調査の概要」：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/gaiyo.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/gaiyo.html</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 職種 第1表 職種（小分類）別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）」（2026年3月24日公開）：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&amp;fileKind=4</a></li>
            <li>e-Stat「令和7年賃金構造基本統計調査 一般労働者 産業大分類 第1表」：<a href="https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&fileKind=4" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040420843&amp;fileKind=4</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "職種別のエンジニア年収", href: "/salary/job-type-salary/" },
              { name: "エンジニアの給料は安いのか", href: "/knowledge/engineer-low-salary/" },
              { name: "平均月収", href: "/knowledge/average-monthly-income/" },
              { name: "ボーナスの平均", href: "/knowledge/bonus-average/" },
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
