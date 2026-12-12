import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "転職理由ランキング｜厚生労働省の令和7年調査で見る男女別・情報通信業の順位【2026年】";
const DESCRIPTION =
  "転職理由のランキングを、厚生労働省の令和7年転職者実態調査（自己都合で辞めた理由・3つまで回答）と令和7年雇用動向調査（前職を辞めた理由）で男女別に整理しました。情報通信業の順位、2つの調査の違い、5年前との比較も当サイトで表にしています。";
const URL = "/knowledge/job-change-reason-ranking/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "ranking", label: "転職者実態調査：自己都合で辞めた理由のランキング（男女別）" },
  { id: "first", label: "「一番の理由」で見たランキング" },
  { id: "it", label: "情報通信業から転職した人の理由（当サイト集計）" },
  { id: "trend", label: "5年前（令和2年調査）との比較" },
  { id: "doukou", label: "雇用動向調査：転職入職者が前職を辞めた理由（男女別）" },
  { id: "age", label: "30代・40代の年齢別の上位理由" },
  { id: "diff", label: "2つの調査の違いと、順位が食い違う理由" },
  { id: "related", label: "関連する詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "転職理由のランキング1位は何ですか？",
    a: "厚生労働省の令和7年転職者実態調査では、自己都合で前の勤め先を辞めた転職者の理由（3つまでの複数回答）の1位は「賃金が低かったから」25.5％でした。2位は「会社の将来に不安を感じたから」25.2％、3位は「満足のいく仕事内容でなかったから」24.7％で、上位3項目の差は1ポイント以内です。最も重要な理由を1つだけ選ぶ設問では、「人間関係がうまくいかなかったから」12.8％が1位でした。",
  },
  {
    q: "男性と女性で転職理由の順位は違いますか？",
    a: "違いがあります。令和7年転職者実態調査（3つまでの複数回答）では、男性の1位は「賃金が低かったから」29.6％、女性の1位は「満足のいく仕事内容でなかったから」23.5％でした。「賃金が低かったから」は男性が女性より8.5ポイント高く、女性では5位です。令和7年雇用動向調査でも、女性は「労働時間、休日等の労働条件が悪かった」12.9％が最も多く、男性は定年・契約期間の満了などを除くと「給料等収入が少なかった」9.9％が最も多くなっています。",
  },
  {
    q: "IT業界（情報通信業）から転職した人の理由は何が多いですか？",
    a: "当サイトがe-Statの令和7年転職者実態調査（個人票）第20表から、直前の勤め先が情報通信業だった転職者の値を抜き出したところ、1位は「会社の将来に不安を感じたから」35.0％、2位は「賃金が低かったから」33.9％、3位は「満足のいく仕事内容でなかったから」31.9％でした。いずれも全産業より7〜10ポイント高い一方、「労働条件（賃金以外）がよくなかったから」は17.7％で、全産業より5.7ポイント低くなっています。",
  },
  {
    q: "雇用動向調査と転職者実態調査で順位が違うのはなぜですか？",
    a: "調査の対象と聞き方が異なるためです。雇用動向調査は、パートタイム労働者を含む常用労働者の転職入職者に、前職を辞めた理由を1つ選んでもらう形式で、定年・契約期間の満了や会社都合も選択肢に含まれます。転職者実態調査は、短時間労働者を除く一般労働者の転職者のうち自己都合で辞めた人に限り、理由を3つまで選んでもらう形式です。そのため、同じ「賃金」に関する理由でも割合の水準と順位が異なります。",
  },
  {
    q: "面接で転職理由を聞かれたら、ランキング上位の理由をそのまま伝えてよいですか？",
    a: "統計上多い理由であっても、面接での伝え方は別に考える必要があります。当サイトでは、本音の理由を応募先で実現したいことにつなげて説明する方法を「退職理由の伝え方」と「転職理由の整理と伝え方」でご説明しています。本ページは公的統計の集計に絞っており、例文は掲載していません。",
  },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thr = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2";
const tdr = "border border-slate-200 px-3 py-2 text-right";

// 令和7年転職者実態調査 表11（概況）／e-Stat 個人票 第20表（3つまでの複数回答、単位：％）
// 順位は「その他」を除く14項目の中で当サイトが付与（2026年12月12日）
const tjRows: { reason: string; all: string; allRank: string; male: string; maleRank: string; female: string; femaleRank: string; diff: string }[] = [
  { reason: "賃金が低かったから", all: "25.5", allRank: "1", male: "29.6", maleRank: "1", female: "21.1", femaleRank: "5", diff: "+8.5" },
  { reason: "会社の将来に不安を感じたから", all: "25.2", allRank: "2", male: "28.3", maleRank: "2", female: "21.9", femaleRank: "3", diff: "+6.4" },
  { reason: "満足のいく仕事内容でなかったから", all: "24.7", allRank: "3", male: "25.8", maleRank: "3", female: "23.5", femaleRank: "1", diff: "+2.3" },
  { reason: "労働条件（賃金以外）がよくなかったから", all: "23.4", allRank: "4", male: "23.6", maleRank: "4", female: "23.1", femaleRank: "2", diff: "+0.5" },
  { reason: "人間関係がうまくいかなかったから", all: "22.2", allRank: "5", male: "22.5", maleRank: "5", female: "21.9", femaleRank: "3", diff: "+0.6" },
  { reason: "能力・実績が正当に評価されないから", all: "18.9", allRank: "6", male: "21.2", maleRank: "6", female: "16.5", femaleRank: "7", diff: "+4.7" },
  { reason: "いろいろな会社で経験を積みたいから", all: "17.1", allRank: "7", male: "15.6", maleRank: "7", female: "18.7", femaleRank: "6", diff: "-3.1" },
  { reason: "他によい仕事があったから", all: "13.5", allRank: "8", male: "14.6", maleRank: "8", female: "12.2", femaleRank: "8", diff: "+2.4" },
  { reason: "安全や衛生等の職場環境がよくなかったから", all: "8.3", allRank: "9", male: "9.0", maleRank: "9", female: "7.6", femaleRank: "10", diff: "+1.4" },
  { reason: "結婚・出産・育児のため", all: "6.4", allRank: "10", male: "4.8", maleRank: "11", female: "8.1", femaleRank: "9", diff: "-3.3" },
  { reason: "雇用が不安定だったため", all: "5.7", allRank: "11", male: "4.9", maleRank: "10", female: "6.5", femaleRank: "12", diff: "-1.6" },
  { reason: "病気・怪我のため", all: "5.1", allRank: "12", male: "3.5", maleRank: "12", female: "6.9", femaleRank: "11", diff: "-3.4" },
  { reason: "家族の転職・転居のため", all: "4.4", allRank: "13", male: "2.9", maleRank: "13", female: "5.9", femaleRank: "13", diff: "-3.0" },
  { reason: "介護・看護のため", all: "2.4", allRank: "14", male: "2.0", maleRank: "14", female: "2.8", femaleRank: "14", diff: "-0.8" },
  { reason: "その他", all: "13.8", allRank: "－", male: "15.0", maleRank: "－", female: "12.5", femaleRank: "－", diff: "+2.5" },
];

// e-Stat 令和7年転職者実態調査（個人票）第21表「一番の理由」（単位：％）。順位は「その他」「不明」を除く14項目で当サイトが付与
const firstRows: { reason: string; all: string; allRank: string; it: string; itRank: string }[] = [
  { reason: "人間関係がうまくいかなかったから", all: "12.8", allRank: "1", it: "10.0", itRank: "4" },
  { reason: "満足のいく仕事内容でなかったから", all: "11.0", allRank: "2", it: "10.1", itRank: "3" },
  { reason: "賃金が低かったから", all: "10.7", allRank: "3", it: "17.2", itRank: "1" },
  { reason: "労働条件（賃金以外）がよくなかったから", all: "10.5", allRank: "4", it: "9.8", itRank: "5" },
  { reason: "会社の将来に不安を感じたから", all: "10.0", allRank: "5", it: "10.3", itRank: "2" },
  { reason: "いろいろな会社で経験を積みたいから", all: "6.0", allRank: "6", it: "4.9", itRank: "8" },
  { reason: "他によい仕事があったから", all: "5.5", allRank: "7", it: "4.8", itRank: "9" },
  { reason: "能力・実績が正当に評価されないから", all: "5.1", allRank: "8", it: "8.6", itRank: "6" },
  { reason: "安全や衛生等の職場環境がよくなかったから", all: "3.4", allRank: "11", it: "7.4", itRank: "7" },
];

// e-Stat 第20表 直前の勤め先の産業＝情報通信業（3つまでの複数回答、単位：％）。差と順位は当サイト算出
const itRows: { reason: string; it: string; itRank: string; itMale: string; itFemale: string; all: string; gap: string }[] = [
  { reason: "会社の将来に不安を感じたから", it: "35.0", itRank: "1", itMale: "37.7", itFemale: "27.2", all: "25.2", gap: "+9.8" },
  { reason: "賃金が低かったから", it: "33.9", itRank: "2", itMale: "35.2", itFemale: "30.1", all: "25.5", gap: "+8.4" },
  { reason: "満足のいく仕事内容でなかったから", it: "31.9", itRank: "3", itMale: "26.4", itFemale: "47.7", all: "24.7", gap: "+7.2" },
  { reason: "人間関係がうまくいかなかったから", it: "22.6", itRank: "4", itMale: "23.5", itFemale: "20.1", all: "22.2", gap: "+0.4" },
  { reason: "能力・実績が正当に評価されないから", it: "19.1", itRank: "5", itMale: "16.9", itFemale: "25.4", all: "18.9", gap: "+0.2" },
  { reason: "労働条件（賃金以外）がよくなかったから", it: "17.7", itRank: "6", itMale: "14.6", itFemale: "26.6", all: "23.4", gap: "-5.7" },
  { reason: "いろいろな会社で経験を積みたいから", it: "16.4", itRank: "7", itMale: "15.2", itFemale: "19.7", all: "17.1", gap: "-0.7" },
  { reason: "他によい仕事があったから", it: "16.1", itRank: "8", itMale: "16.2", itFemale: "15.5", all: "13.5", gap: "+2.6" },
  { reason: "安全や衛生等の職場環境がよくなかったから", it: "10.9", itRank: "9", itMale: "11.5", itFemale: "9.2", all: "8.3", gap: "+2.6" },
  { reason: "雇用が不安定だったため", it: "1.7", itRank: "13", itMale: "1.8", itFemale: "1.5", all: "5.7", gap: "-4.0" },
];

// 表11 の「令和２(2020)年調査」行と令和7年の総数（3つまでの複数回答、単位：％）。差は当サイト算出
const trendRows: { reason: string; r2: string; r2Rank: string; r7: string; r7Rank: string; gap: string }[] = [
  { reason: "労働条件（賃金以外）がよくなかったから", r2: "28.2", r2Rank: "1", r7: "23.4", r7Rank: "4", gap: "-4.8" },
  { reason: "満足のいく仕事内容でなかったから", r2: "26.0", r2Rank: "2", r7: "24.7", r7Rank: "3", gap: "-1.3" },
  { reason: "賃金が低かったから", r2: "23.8", r2Rank: "3", r7: "25.5", r7Rank: "1", gap: "+1.7" },
  { reason: "会社の将来に不安を感じたから", r2: "23.3", r2Rank: "4", r7: "25.2", r7Rank: "2", gap: "+1.9" },
  { reason: "人間関係がうまくいかなかったから", r2: "23.0", r2Rank: "5", r7: "22.2", r7Rank: "5", gap: "-0.8" },
  { reason: "能力・実績が正当に評価されないから", r2: "15.3", r2Rank: "8", r7: "18.9", r7Rank: "6", gap: "+3.6" },
  { reason: "雇用が不安定だったため", r2: "8.3", r2Rank: "10", r7: "5.7", r7Rank: "11", gap: "-2.6" },
];

// 令和7年雇用動向調査 表5（単位：％）。順位は「その他の個人的理由」「その他の理由（出向等を含む）」を除く11項目で当サイトが付与
const doukouRows: { reason: string; kind: string; male: string; maleRank: string; female: string; femaleRank: string; maleDiff: string; femaleDiff: string }[] = [
  { reason: "定年・契約期間の満了", kind: "その他の理由", male: "16.1", maleRank: "1", female: "9.8", femaleRank: "3", maleDiff: "+2.0", femaleDiff: "-0.9" },
  { reason: "給料等収入が少なかった", kind: "個人的理由", male: "9.9", maleRank: "2", female: "8.6", femaleRank: "4", maleDiff: "-0.2", femaleDiff: "+0.3" },
  { reason: "職場の人間関係が好ましくなかった", kind: "個人的理由", male: "8.9", maleRank: "3", female: "11.5", femaleRank: "2", maleDiff: "-0.1", femaleDiff: "-0.2" },
  { reason: "労働時間、休日等の労働条件が悪かった", kind: "個人的理由", male: "8.5", maleRank: "4", female: "12.9", femaleRank: "1", maleDiff: "-0.1", femaleDiff: "+0.1" },
  { reason: "会社の将来が不安だった", kind: "個人的理由", male: "6.9", maleRank: "5", female: "4.3", femaleRank: "7", maleDiff: "-0.5", femaleDiff: "-0.8" },
  { reason: "会社都合", kind: "その他の理由", male: "5.3", maleRank: "6", female: "6.2", femaleRank: "5", maleDiff: "+0.1", femaleDiff: "+0.9" },
  { reason: "仕事の内容に興味を持てなかった", kind: "個人的理由", male: "5.2", maleRank: "7", female: "4.6", femaleRank: "6", maleDiff: "+0.8", femaleDiff: "+1.0" },
  { reason: "能力・個性・資格を生かせなかった", kind: "個人的理由", male: "5.2", maleRank: "7", female: "3.9", femaleRank: "8", maleDiff: "+1.4", femaleDiff: "+0.2" },
  { reason: "出産・育児", kind: "個人的理由", male: "0.5", maleRank: "10", female: "1.6", femaleRank: "9", maleDiff: "0.0", femaleDiff: "-0.2" },
  { reason: "結婚", kind: "個人的理由", male: "0.5", maleRank: "10", female: "1.4", femaleRank: "10", maleDiff: "-0.1", femaleDiff: "-0.5" },
  { reason: "介護・看護", kind: "個人的理由", male: "0.8", maleRank: "9", female: "1.0", femaleRank: "11", maleDiff: "-0.4", femaleDiff: "0.0" },
  { reason: "その他の個人的理由", kind: "個人的理由", male: "16.8", maleRank: "－", female: "23.8", femaleRank: "－", maleDiff: "-3.4", femaleDiff: "-0.5" },
  { reason: "その他の理由（出向等を含む）", kind: "その他の理由", male: "12.1", maleRank: "－", female: "7.8", femaleRank: "－", maleDiff: "-1.4", femaleDiff: "0.0" },
];

// 令和7年雇用動向調査 表5 の年齢階級別（単位：％）。仕事に関する6項目のみ当サイトが抜粋
const ageRows: { reason: string; m30: string; m35: string; m40: string; m45: string; f30: string; f35: string; f40: string; f45: string }[] = [
  { reason: "給料等収入が少なかった", m30: "13.4", m35: "11.2", m40: "9.5", m45: "11.5", f30: "12.2", f35: "8.5", f40: "11.4", f45: "10.1" },
  { reason: "労働時間、休日等の労働条件が悪かった", m30: "13.0", m35: "11.1", m40: "9.6", m45: "7.5", f30: "10.1", f35: "13.7", f40: "8.8", f45: "13.1" },
  { reason: "会社の将来が不安だった", m30: "10.0", m35: "12.7", m40: "10.7", m45: "5.8", f30: "7.8", f35: "3.9", f40: "3.8", f45: "6.6" },
  { reason: "職場の人間関係が好ましくなかった", m30: "5.9", m35: "9.5", m40: "7.3", m45: "13.3", f30: "10.6", f35: "8.3", f40: "15.4", f45: "11.2" },
  { reason: "能力・個性・資格を生かせなかった", m30: "5.2", m35: "6.9", m40: "11.0", m45: "6.5", f30: "2.6", f35: "4.7", f40: "4.6", f45: "3.9" },
  { reason: "仕事の内容に興味を持てなかった", m30: "9.0", m35: "5.5", m40: "7.9", m45: "4.8", f30: "2.7", f35: "5.1", f40: "5.8", f45: "7.8" },
];

// 令和7年転職者実態調査 表11 の年齢階級別（男女計、3つまでの複数回答、単位：％）。6項目を当サイトが抜粋
const tjAgeRows: { reason: string; a35: string; a40: string; a45: string }[] = [
  { reason: "会社の将来に不安を感じたから", a35: "32.2", a40: "33.9", a45: "24.5" },
  { reason: "賃金が低かったから", a35: "30.6", a40: "27.0", a45: "28.7" },
  { reason: "労働条件（賃金以外）がよくなかったから", a35: "21.8", a40: "27.7", a45: "20.3" },
  { reason: "満足のいく仕事内容でなかったから", a35: "21.7", a40: "15.3", a45: "23.5" },
  { reason: "能力・実績が正当に評価されないから", a35: "19.6", a40: "30.3", a45: "17.3" },
  { reason: "人間関係がうまくいかなかったから", a35: "17.9", a40: "23.7", a45: "21.6" },
];

// 2つの調査の違い（各調査の「調査の概要」と表の注記から当サイトが整理）
const surveyRows: { item: string; doukou: string; tenshoku: string }[] = [
  { item: "調査の対象期間", doukou: "令和7（2025）年1〜12月の入職者", tenshoku: "令和6（2024）年10月1日〜令和7（2025）年9月30日に雇用された転職者（令和7年10月1日現在の状況）" },
  { item: "対象となる人", doukou: "常用労働者5人以上の事業所に入職した常用労働者のうち、前職が雇用者で調査時に在籍している転職入職者（パートタイム労働者を含む）", tenshoku: "常用労働者5人以上の事業所の一般労働者（短時間労働者を除く）のうち、雇用される前の1年間に他企業に雇用された経験のある人" },
  { item: "理由を聞いた範囲", doukou: "前職を辞めた人全員（定年・契約期間の満了、会社都合を含む）", tenshoku: "直前の勤め先を「自己都合」で辞めた人（転職者の81.3％）" },
  { item: "回答方式", doukou: "1つを選ぶ（構成比の合計が100％）", tenshoku: "3つまでの複数回答（合計は100％を超える）。別に「一番の理由」を1つ選ぶ設問あり" },
  { item: "集計の規模", doukou: "集計入職者数 57,896人（入職者調査全体）", tenshoku: "個人調査の有効回答 7,310人" },
  { item: "公表日", doukou: "2026年8月31日（令和7年結果）", tenshoku: "2026年9月25日（令和7年結果。前回は令和2年）" },
  { item: "産業別の値", doukou: "公表資料（結果の概要）の表5には男女・年齢別のみ掲載", tenshoku: "e-Statの統計表に直前の勤め先の産業別（情報通信業など）の値あり" },
];

// 当サイト作成：2つの調査で内容が近い項目の対応と順位
const mapRows: { tenshoku: string; doukou: string; tjMale: string; tjFemale: string; dkMale: string; dkFemale: string }[] = [
  { tenshoku: "賃金が低かったから", doukou: "給料等収入が少なかった", tjMale: "1位（29.6％）", tjFemale: "5位（21.1％）", dkMale: "1位（9.9％）", dkFemale: "3位（8.6％）" },
  { tenshoku: "会社の将来に不安を感じたから", doukou: "会社の将来が不安だった", tjMale: "2位（28.3％）", tjFemale: "3位（21.9％）", dkMale: "4位（6.9％）", dkFemale: "5位（4.3％）" },
  { tenshoku: "満足のいく仕事内容でなかったから", doukou: "仕事の内容に興味を持てなかった", tjMale: "3位（25.8％）", tjFemale: "1位（23.5％）", dkMale: "5位（5.2％）", dkFemale: "4位（4.6％）" },
  { tenshoku: "労働条件（賃金以外）がよくなかったから", doukou: "労働時間、休日等の労働条件が悪かった", tjMale: "4位（23.6％）", tjFemale: "2位（23.1％）", dkMale: "3位（8.5％）", dkFemale: "1位（12.9％）" },
  { tenshoku: "人間関係がうまくいかなかったから", doukou: "職場の人間関係が好ましくなかった", tjMale: "5位（22.5％）", tjFemale: "3位（21.9％）", dkMale: "2位（8.9％）", dkFemale: "2位（11.5％）" },
  { tenshoku: "能力・実績が正当に評価されないから", doukou: "能力・個性・資格を生かせなかった", tjMale: "6位（21.2％）", tjFemale: "6位（16.5％）", dkMale: "5位（5.2％）", dkFemale: "6位（3.9％）" },
];

export default function JobChangeReasonRankingPage() {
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
          { name: "転職理由ランキング" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          転職理由ランキング｜厚生労働省の令和7年調査で見る男女別・情報通信業の順位
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月12日 | 公式資料の確認日: 2026年12月12日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】転職理由のランキング</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>厚生労働省の令和7年転職者実態調査によると、自己都合で前の勤め先を辞めた転職者の理由（3つまでの複数回答）は、1位「賃金が低かったから」25.5％、2位「会社の将来に不安を感じたから」25.2％、3位「満足のいく仕事内容でなかったから」24.7％、4位「労働条件（賃金以外）がよくなかったから」23.4％、5位「人間関係がうまくいかなかったから」22.2％でした。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・上位5項目の差は3.3ポイントの範囲に収まっており、特定の1つの理由が突出しているわけではありません</li>
              <li>・男性の1位は「賃金が低かったから」29.6％、女性の1位は「満足のいく仕事内容でなかったから」23.5％です</li>
              <li>・最も重要な理由を1つだけ選ぶ設問では、「人間関係がうまくいかなかったから」12.8％が1位でした</li>
              <li>・当サイトの集計では、直前の勤め先が情報通信業の転職者は「会社の将来に不安を感じたから」35.0％が1位で、全産業より9.8ポイント高くなっています</li>
              <li>・令和7年雇用動向調査（前職を辞めた理由を1つ選ぶ形式）では、女性は「労働時間、休日等の労働条件が悪かった」12.9％、男性は「給料等収入が少なかった」9.9％が、仕事に関する理由の中で最も多くなっています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          「転職理由」の順位を示す公的統計には、厚生労働省の「転職者実態調査」と「雇用動向調査」の2つがあります。本記事では、2026年12月12日時点で公表されている最新の結果（いずれも令和7年）の公表資料と、e-Statに掲載された統計表（Excel形式）を当サイトで取得し、男女別の順位、直前の勤め先が情報通信業だった転職者の順位、令和2年調査との比較を表にまとめました。順位は公表値をもとに当サイトが付けたもので、2つの調査の対象と聞き方の違いもあわせてご説明します。
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          本ページは統計の集計に絞っています。面接や退職の場面での伝え方は<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link>と<Link href="/knowledge/motivation/" className="text-blue-600 hover:underline">転職理由の整理と伝え方</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年12月12日"
          sources={[
            "厚生労働省「令和7年転職者実態調査の概況」表10・表11",
            "e-Stat 令和7年転職者実態調査（個人票）第20表・第21表",
            "厚生労働省「令和7年 雇用動向調査結果の概要」表5",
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

        <section id="ranking" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">転職者実態調査：自己都合で辞めた理由のランキング（男女別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職者実態調査は、厚生労働省が転職者を受け入れた事業所と転職者本人を対象に、おおむね5年ごとに実施している調査です。令和7年調査（2026年9月25日公表）では、転職者が直前の勤め先を離職した主な理由は「自己都合」が81.3％で、男性80.9％、女性81.7％でした（概況の表10）。次の表は、この自己都合で辞めた転職者に、具体的な理由を3つまで選んでもらった結果（概況の表11）です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>自己都合で辞めた理由</th>
                  <th className={thr}>男女計（順位）</th>
                  <th className={thr}>男性（順位）</th>
                  <th className={thr}>女性（順位）</th>
                  <th className={thr}>男女差（男性−女性）</th>
                </tr>
              </thead>
              <tbody>
                {tjRows.map((r) => (
                  <tr key={r.reason} className={r.allRank === "1" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.reason}</td>
                    <td className={tdr}>{r.all}％（{r.allRank}）</td>
                    <td className={tdr}>{r.male}％（{r.maleRank}）</td>
                    <td className={tdr}>{r.female}％（{r.femaleRank}）</td>
                    <td className={tdr}>{r.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年転職者実態調査の概況」表11（自己都合離職による転職者計＝100、3つまでの複数回答）。同じ値をe-Stat 個人票 第20表でも確認しました。順位は「その他」を除く14項目の中で当サイトが付けたもので、同じ値は同順位としています。男女差（ポイント）は当サイトの算出です（2026年12月12日）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            当サイトで男女の差を計算すると、男性が女性より高い項目は「賃金が低かったから」（+8.5ポイント）、「会社の将来に不安を感じたから」（+6.4ポイント）、「能力・実績が正当に評価されないから」（+4.7ポイント）の順でした。女性が男性より高い項目は「病気・怪我のため」（3.4ポイント）、「結婚・出産・育児のため」（3.3ポイント）、「いろいろな会社で経験を積みたいから」（3.1ポイント）です。「労働条件（賃金以外）」と「人間関係」は男女の差が1ポイント未満で、男女とも2割強の方が理由に挙げています。
          </p>
        </section>

        <section id="first" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">「一番の理由」で見たランキング</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            同調査では、3つまでの理由とは別に、自己都合で辞めた「一番の理由」を1つ選んでもらっています。e-Statの統計表（個人票 第21表）から当サイトが値を並べたところ、3つまでの複数回答では5位だった「人間関係がうまくいかなかったから」が、一番の理由では12.8％で1位になりました。人間関係は、挙げる人の割合では5位でも、挙げた人にとっては決定的な理由になりやすいと考えられます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>一番の理由</th>
                  <th className={thr}>全産業</th>
                  <th className={thr}>全産業の順位</th>
                  <th className={thr}>直前の勤め先が情報通信業</th>
                  <th className={thr}>情報通信業の順位</th>
                </tr>
              </thead>
              <tbody>
                {firstRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={tdr}>{r.allRank}位</td>
                    <td className={tdr}>{r.it}％</td>
                    <td className={tdr}>{r.itRank}位</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：e-Stat 令和7年転職者実態調査（個人票）第21表「直前の勤め先を自己都合により離職した一番の理由別転職者割合」構成比（自己都合による離職者計＝100）。全産業で上位の9項目を抜き出しました。順位は「その他」（全産業8.9％、情報通信業8.6％）と「不明」を除く14項目の中で当サイトが付けたものです（2026年12月12日取得）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            一番の理由でも、上位5項目はいずれも10〜13％の範囲にあり、複数回答と同じく理由が分散しています。直前の勤め先が情報通信業の転職者では「賃金が低かったから」が17.2％で1位となり、全産業（10.7％）より6.5ポイント高くなりました。
          </p>
        </section>

        <section id="it" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">情報通信業から転職した人の理由（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            e-Statの令和7年転職者実態調査（個人票）第20表には、直前の勤め先の産業別の値が掲載されています。当サイトでは、直前の勤め先が情報通信業だった転職者の値を抜き出し、全産業と比べました。情報通信業には、ソフトウェア業・情報処理サービス業のほか、通信業・放送業・映像制作業なども含まれ、エンジニア以外の職種の方も含まれます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>自己都合で辞めた理由</th>
                  <th className={thr}>情報通信業（順位）</th>
                  <th className={thr}>うち男性</th>
                  <th className={thr}>うち女性</th>
                  <th className={thr}>全産業</th>
                  <th className={thr}>差（情報通信業−全産業）</th>
                </tr>
              </thead>
              <tbody>
                {itRows.map((r) => (
                  <tr key={r.reason} className={r.itRank === "1" ? "bg-petrol-soft font-medium" : ""}>
                    <td className={td}>{r.reason}</td>
                    <td className={tdr}>{r.it}％（{r.itRank}）</td>
                    <td className={tdr}>{r.itMale}％</td>
                    <td className={tdr}>{r.itFemale}％</td>
                    <td className={tdr}>{r.all}％</td>
                    <td className={tdr}>{r.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：e-Stat 令和7年転職者実態調査（個人票）第20表「直前の勤め先を自己都合により離職した具体的理由別転職者割合」構成比（3つまでの複数回答）のうち、直前の勤め先の産業「情報通信業」と「直前の勤め先の産業計」の行。順位は「その他」を除く14項目の中で当サイトが付け、差（ポイント）は当サイトが算出しました（2026年12月12日取得）。統計表には情報通信業の回答者数が掲載されていないため、特に男女別の値は標本の少なさによる振れを含む目安としてご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            情報通信業から転職した方では、「会社の将来に不安を感じたから」（+9.8ポイント）、「賃金が低かったから」（+8.4ポイント）、「満足のいく仕事内容でなかったから」（+7.2ポイント）が全産業より高く、上位3項目はいずれも3割を超えました。一方、「労働条件（賃金以外）がよくなかったから」は17.7％で、全産業より5.7ポイント低く、順位も6位です。女性では「満足のいく仕事内容でなかったから」が47.7％と特に高くなっています。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            雇用動向調査（令和7年）では、情報通信業の離職率は10.4％で、産業計の13.7％を下回っています。労働時間や離職率を他の産業と比べた結果は<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか（公的統計で他業種と比較）</Link>でご説明しています。また、同じ転職者実態調査で転職者が現在の勤め先を選んだ理由は<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link>で集計しています。
          </p>
        </section>

        <section id="trend" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">5年前（令和2年調査）との比較</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            令和7年の概況の表11には、前回の令和2年調査の値も掲載されています。当サイトで両者の差を計算したところ、令和2年調査で1位だった「労働条件（賃金以外）がよくなかったから」は4.8ポイント低下して4位となり、「賃金が低かったから」と「会社の将来に不安を感じたから」が上位に入れ替わりました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>自己都合で辞めた理由</th>
                  <th className={thr}>令和2年調査（順位）</th>
                  <th className={thr}>令和7年調査（順位）</th>
                  <th className={thr}>差（ポイント）</th>
                </tr>
              </thead>
              <tbody>
                {trendRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={tdr}>{r.r2}％（{r.r2Rank}）</td>
                    <td className={tdr}>{r.r7}％（{r.r7Rank}）</td>
                    <td className={tdr}>{r.gap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年転職者実態調査の概況」表11の「総数」と「令和２(2020)年調査」の行（3つまでの複数回答）。順位は「その他」を除く14項目の中で当サイトが付け、差は当サイトが算出しました。2つの調査は対象期間が異なり、令和2年調査の時期は新型コロナウイルス感染症の流行期と重なります。変化の理由は調査結果からは特定できないため、目安としてご覧ください。
          </p>
        </section>

        <section id="doukou" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">雇用動向調査：転職入職者が前職を辞めた理由（男女別）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用動向調査は、厚生労働省が毎年実施している、事業所の入職・離職と入職者・離職者の個人別の事情を調べる調査です。令和7年の結果（2026年8月31日公表）では、令和7年1年間の転職入職者は506万1,800人（男性244万9,800人、女性261万2,000人）でした。結果の概要の表5は、転職入職者が前職を辞めた理由を1つ選ぶ形式で集計しており、男女計の値は掲載されていません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>前職を辞めた理由</th>
                  <th className={th}>区分</th>
                  <th className={thr}>男性（順位）</th>
                  <th className={thr}>女性（順位）</th>
                  <th className={thr}>男性の前年差</th>
                  <th className={thr}>女性の前年差</th>
                </tr>
              </thead>
              <tbody>
                {doukouRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={td}>{r.kind}</td>
                    <td className={tdr}>{r.male}％（{r.maleRank}）</td>
                    <td className={tdr}>{r.female}％（{r.femaleRank}）</td>
                    <td className={tdr}>{r.maleDiff}</td>
                    <td className={tdr}>{r.femaleDiff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年 雇用動向調査結果の概要」表5「転職入職者が前職を辞めた理由別割合」（転職入職者のうち前職雇用者で調査時在籍者。自営業からの転職入職者を含まない。計には理由不詳を含む）。前年差は同表に掲載された値です。順位は「その他の個人的理由」と「その他の理由（出向等を含む）」を除く11項目の中で当サイトが付けたもので、同じ値は同順位としています（2026年12月12日確認）。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            厚生労働省の結果の概要は、男性は「その他の個人的理由」16.8％と「その他の理由（出向等を含む）」12.1％を除くと「定年・契約期間の満了」16.1％が最も多く、次いで「給料等収入が少なかった」9.9％、女性は「その他の個人的理由」23.8％を除くと「労働時間、休日等の労働条件が悪かった」12.9％が最も多く、次いで「職場の人間関係が好ましくなかった」11.5％としています。仕事に関する6項目に限って当サイトで順位を付けると、男性は給料・人間関係・労働条件の順、女性は労働条件・人間関係・給料の順となり、上位3項目の顔ぶれは男女で同じで、順序が異なります。
          </p>
        </section>

        <section id="age" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">30代・40代の年齢別の上位理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            雇用動向調査の表5には、5歳刻みの年齢階級別の値も掲載されています。当サイトでは、30〜49歳の4つの年齢階級について、仕事に関する6項目を抜き出しました。各列で最も高い値は太字にしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>前職を辞めた理由</th>
                  <th className={thr}>男性 30〜34歳</th>
                  <th className={thr}>男性 35〜39歳</th>
                  <th className={thr}>男性 40〜44歳</th>
                  <th className={thr}>男性 45〜49歳</th>
                  <th className={thr}>女性 30〜34歳</th>
                  <th className={thr}>女性 35〜39歳</th>
                  <th className={thr}>女性 40〜44歳</th>
                  <th className={thr}>女性 45〜49歳</th>
                </tr>
              </thead>
              <tbody>
                {ageRows.map((r) => (
                  <tr key={r.reason}>
                    <td className={td}>{r.reason}</td>
                    <td className={tdr}>{r.reason === "給料等収入が少なかった" ? <strong>{r.m30}％</strong> : `${r.m30}％`}</td>
                    <td className={tdr}>{r.reason === "会社の将来が不安だった" ? <strong>{r.m35}％</strong> : `${r.m35}％`}</td>
                    <td className={tdr}>{r.reason === "能力・個性・資格を生かせなかった" ? <strong>{r.m40}％</strong> : `${r.m40}％`}</td>
                    <td className={tdr}>{r.reason === "職場の人間関係が好ましくなかった" ? <strong>{r.m45}％</strong> : `${r.m45}％`}</td>
                    <td className={tdr}>{r.reason === "給料等収入が少なかった" ? <strong>{r.f30}％</strong> : `${r.f30}％`}</td>
                    <td className={tdr}>{r.reason === "労働時間、休日等の労働条件が悪かった" ? <strong>{r.f35}％</strong> : `${r.f35}％`}</td>
                    <td className={tdr}>{r.reason === "職場の人間関係が好ましくなかった" ? <strong>{r.f40}％</strong> : `${r.f40}％`}</td>
                    <td className={tdr}>{r.reason === "労働時間、休日等の労働条件が悪かった" ? <strong>{r.f45}％</strong> : `${r.f45}％`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年 雇用動向調査結果の概要」表5の年齢階級別の行から、当サイトが6項目を抜き出しました。表に載せていない「その他の個人的理由」（男性30〜49歳で13.6〜18.3％、女性で19.4〜24.2％）は、各年齢階級で6項目のいずれよりも高い値です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男性では、30〜34歳は「給料等収入が少なかった」、35〜39歳は「会社の将来が不安だった」、40〜44歳は「能力・個性・資格を生かせなかった」、45〜49歳は「職場の人間関係が好ましくなかった」が6項目の中で最も高く、年齢階級によって上位の理由が入れ替わっています。転職者実態調査（3つまでの複数回答・男女計）でも、次の表のとおり40〜44歳では「能力・実績が正当に評価されないから」が30.3％と、他の年齢階級より高くなっています。
          </p>
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>自己都合で辞めた理由</th>
                  <th className={thr}>35〜39歳</th>
                  <th className={thr}>40〜44歳</th>
                  <th className={thr}>45〜49歳</th>
                  <th className={thr}>全年齢</th>
                </tr>
              </thead>
              <tbody>
                {tjAgeRows.map((r) => {
                  const all = tjRows.find((t) => t.reason === r.reason)?.all ?? "";
                  return (
                    <tr key={r.reason}>
                      <td className={td}>{r.reason}</td>
                      <td className={tdr}>{r.a35}％</td>
                      <td className={tdr}>{r.a40}％</td>
                      <td className={tdr}>{r.a45}％</td>
                      <td className={tdr}>{all}％</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            出典：厚生労働省「令和7年転職者実態調査の概況」表11の年齢階級別の行（男女計、3つまでの複数回答）から、当サイトが6項目を抜き出しました。
          </p>
        </section>

        <section id="diff" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">2つの調査の違いと、順位が食い違う理由</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            転職理由のランキングとして紹介される値は、どちらの調査かによって水準が大きく異なります。雇用動向調査では「給料等収入が少なかった」が男性9.9％、転職者実態調査では「賃金が低かったから」が男性29.6％と、同じ賃金に関する理由でも約3倍の差があります。これは、次の表のとおり、対象と回答方式が異なるためです。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>雇用動向調査（令和7年）</th>
                  <th className={th}>転職者実態調査（令和7年）</th>
                </tr>
              </thead>
              <tbody>
                {surveyRows.map((r) => (
                  <tr key={r.item}>
                    <td className={td}>{r.item}</td>
                    <td className={td}>{r.doukou}</td>
                    <td className={td}>{r.tenshoku}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            各調査の「調査の概要」と、雇用動向調査の表5・転職者実態調査の表10・表11の注記から当サイトが整理しました（2026年12月12日確認）。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-2">内容が近い6項目の順位の対応（当サイト作成）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            2つの調査の選択肢は文言が異なりますが、内容が近い6項目を当サイトで対応させ、6項目の中での順位を男女別に並べました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>転職者実態調査の選択肢</th>
                  <th className={th}>雇用動向調査の選択肢</th>
                  <th className={thr}>転職者実態 男性</th>
                  <th className={thr}>転職者実態 女性</th>
                  <th className={thr}>雇用動向 男性</th>
                  <th className={thr}>雇用動向 女性</th>
                </tr>
              </thead>
              <tbody>
                {mapRows.map((r) => (
                  <tr key={r.tenshoku}>
                    <td className={td}>{r.tenshoku}</td>
                    <td className={td}>{r.doukou}</td>
                    <td className={tdr}>{r.tjMale}</td>
                    <td className={tdr}>{r.tjFemale}</td>
                    <td className={tdr}>{r.dkMale}</td>
                    <td className={tdr}>{r.dkFemale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            当サイト作成（2026年12月12日）。順位は表内の6項目の中での順位で、同じ値は同順位としています。「満足のいく仕事内容でなかった」と「仕事の内容に興味を持てなかった」、「能力・実績が正当に評価されない」と「能力・個性・資格を生かせなかった」は、文言が同一ではないため、対応は目安です。
          </p>
          <p className="text-slate-600 leading-relaxed mt-4">
            男性の1位が「賃金」である点は2つの調査で共通しています。一方、「会社の将来への不安」は転職者実態調査では男女とも上位ですが、雇用動向調査では4〜5位です。「人間関係」は逆に、雇用動向調査では男女とも2位、転職者実態調査では3〜5位でした。1つだけ選ぶ形式では人間関係が上位になりやすいことは、転職者実態調査の「一番の理由」で人間関係が1位だった結果とも合っています。転職理由のランキングを引用する際は、どの調査の、どの聞き方による値かを確認することをおすすめします。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">関連する詳しい情報</h2>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>面接・退職時の理由の伝え方と例文：<Link href="/knowledge/resignation-reason/" className="text-blue-600 hover:underline">退職理由の伝え方</Link></li>
            <li>転職理由の整理と言い換え：<Link href="/knowledge/motivation/" className="text-blue-600 hover:underline">転職理由の整理と伝え方</Link></li>
            <li>情報通信業の労働時間・離職率の比較：<Link href="/knowledge/it-industry-working-conditions/" className="text-blue-600 hover:underline">IT業界はブラックか</Link></li>
            <li>転職者が勤め先を選んだ理由の集計：<Link href="/knowledge/motivation-letter/" className="text-blue-600 hover:underline">志望動機の作り方</Link></li>
            <li>入社後に後悔しやすいパターン：<Link href="/knowledge/regret/" className="text-blue-600 hover:underline">転職の後悔を防ぐ</Link></li>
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
            <li>厚生労働省「令和7年転職者実態調査の概況」（2026年9月25日公表）：<a href="https://www.mhlw.go.jp/toukei/list/6-18c-r07.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/6-18c-r07.html</a></li>
            <li>同 個人調査「離職理由」（表10・表11、PDF）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-02.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-2-02.pdf</a></li>
            <li>同 調査の概要（PDF）：<a href="https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/list/dl/6-18c-r07-gaiyo.pdf</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第20表 直前の勤め先を自己都合により離職した具体的理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505230</a></li>
            <li>e-Stat 令和7年転職者実態調査（個人票）第21表 直前の勤め先を自己都合により離職した一番の理由別転職者割合：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505231" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.e-stat.go.jp/stat-search/files?stat_infid=000040505231</a></li>
            <li>厚生労働省「令和7年 雇用動向調査結果の概要」（2026年8月31日公表）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/index.html</a></li>
            <li>同 「３ 転職入職者の状況」（表5、PDF）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-03.pdf</a></li>
            <li>同 調査の概要（PDF）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaiyo.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/gaiyo.pdf</a></li>
            <li>同 「１ 労働移動者の概況」（表1・転職入職者数、PDF）：<a href="https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-01.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.mhlw.go.jp/toukei/itiran/roudou/koyou/doukou/26-2/dl/kekka_gaiyo-01.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "退職理由の伝え方【面接・退職時の本音と建前】例文付き", href: "/knowledge/resignation-reason/" },
              { name: "転職理由の整理と伝え方｜ネガポジ変換の例文集とNG理由", href: "/knowledge/motivation/" },
              { name: "IT業界はブラックか｜労働時間・残業・離職率を公的統計で比較", href: "/knowledge/it-industry-working-conditions/" },
              { name: "転職の後悔を防ぐ｜よくある後悔パターンと入社前チェックリスト", href: "/knowledge/regret/" },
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
