import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

export const metadata: Metadata = {
  alternates: { canonical: "/knowledge/" },
  title: "エンジニア転職お役立ちガイド一覧【75記事】テーマ別",
  description:
    "書類・面接・年収・エージェント活用・転職プロセス・働き方・悩み・属性別まで、30代40代エンジニアの転職に役立つ全50記事をテーマ別に整理します。転職ステージ別の読む順番も解説します。",
};

const knowledgeCategories = [
  {
    category: "書類・自己PR",
    intro: "選考突破の起点となる書類づくりについて、経歴の棚卸しから見せ方までを解説します。",
    items: [
      { name: "自己PRの書き方・例文", href: "/knowledge/self-pr/", desc: "Before/Afterと職種別例文で、評価される自己PRの作り方を解説します。" },
      { name: "ポータブルスキルとは", href: "/knowledge/portable-skills/", desc: "厚生労働省のポータブルスキル9要素と5段階の水準を、PM・SE・インフラの場面に当てはめた対応表で整理し、令和7年転職者実態調査の採用理由・賃金決定の要素を当サイトが集計しています。" },
      { name: "志望動機の作り方", href: "/knowledge/motivation-letter/", desc: "企業が転職者を採用する理由の公的調査と、情報通信業の転職者が勤め先を選んだ理由（当サイト集計）、組み立ての手順を整理します。" },
      { name: "Webデザイナーの志望動機", href: "/knowledge/web-designer-motivation/", desc: "厚生労働省 job tag のタスク実施率とスキルの数値をもとに、前職の経験を志望動機の材料に対応させた表（当サイト作成）、有効求人倍率0.11倍などの求人統計、前職別の作成例3件を整理します。" },
      { name: "第二新卒の志望動機", href: "/knowledge/second-new-grad-motivation/", desc: "令和5年若年者雇用実態調査で、企業が若手の中途採用で重視する点（意欲72.7％・職業経験42.3％）と情報通信業の新卒採用との差を当サイトで集計し、志望動機の組み立て方を整理しています。" },
      { name: "スキルシートの書き方", href: "/knowledge/skill-sheet/", desc: "職務経歴書との違いと記入例を、SES・フリーランス向けに解説します。" },
      { name: "経歴の空白期間の説明方法", href: "/knowledge/career-gap/", desc: "ブランクを不利にしない理由別の説明の型と例文です。" },
      { name: "転職回数が多い場合の対策", href: "/knowledge/job-change-count/", desc: "一貫性の軸の作り方で回数の多さをカバーします。" },
      { name: "短期離職からの転職", href: "/knowledge/short-tenure-job-change/", desc: "令和7年雇用動向調査から、離職者に占める勤続1年未満の割合を情報通信業と産業計で当サイトが集計し、失業保険の受給要件と退職の手続きを法令で整理しました。" },
      { name: "職務経歴書の書き方", href: "/knowledge/resume/", desc: "Before/After例文を含むテンプレート付きのガイドです。" },
      { name: "ポートフォリオ作成ガイド", href: "/knowledge/portfolio/", desc: "書類選考を突破するための見せ方のコツです。" },
      { name: "自己分析のやり方", href: "/knowledge/self-analysis/", desc: "強み・志向を言語化してPR軸を固めます。" },
      { name: "市場価値の調べ方", href: "/knowledge/market-value/", desc: "自分の経歴が今いくらで評価されるかを把握します。" },
      { name: "LinkedIn活用術", href: "/knowledge/linkedin/", desc: "スカウトを呼び込むプロフィールの整え方です。" },
      { name: "サイドプロジェクトの活かし方", href: "/knowledge/side-project/", desc: "個人開発を職務経歴で強みに変えます。" },
      { name: "エンジニアの履歴書テンプレート", href: "/knowledge/rirekisho-template/", desc: "厚生労働省履歴書様式例の13欄と旧JIS様式との違いを集計し、各欄の書き方と資格の正式名称を整理します。" },
      { name: "「現在に至る」「以上」の書き方", href: "/knowledge/genzai-ni-itaru/", desc: "在職中・退職予定・離職中・派遣の記入例と書く位置を、ハローワークの「応募書類の作り方」にもとづいて整理しました。" },
      { name: "不採用の履歴書は返却される？", href: "/knowledge/rirekisho-return/", desc: "個人情報保護委員会Q&A・個人情報保護法・ハローワークの求人者向け案内で返却の扱いを確認し、返却・削除の求め方と依頼文例を整理します。" },
      { name: "履歴書の職歴欄の派遣の書き方", href: "/knowledge/rirekisho-haken/", desc: "派遣元と派遣先の書き分けを労働者派遣法で確認し、登録型・無期雇用派遣・紹介予定派遣・派遣先が複数ある場合の記入例と比較表を掲載します。IT職の派遣で無期雇用が占める割合も当サイトで計算しています。" },
      { name: "履歴書の封筒の書き方", href: "/knowledge/rirekisho-envelope/", desc: "ハローワークの「応募書類の作り方」と日本郵便の料金表で、角形2号の表面・裏面の書き方と料金を確認し、書類の枚数別の重さと料金区分を当サイトで計算しました。" },
      { name: "職歴ロンダリングとは", href: "/knowledge/career-history-falsification/", desc: "法令用語ではないことをe-Govで確認し、モデル就業規則の懲戒事由・判決2件・入社手続きで前職の情報が記載される書類の一覧から、経歴詐称のリスクと正しい説明方法を整理します。" },
    ],
  },
  {
    category: "面接対策",
    intro: "技術・行動・実技まで、面接形式ごとの準備ポイントです。",
    items: [
      { name: "面接の逆質問", href: "/knowledge/reverse-questions/", desc: "ミドル層向けに、評価される逆質問の例文とNG例を紹介します。" },
      { name: "面接の一人称（わたし・わたくし）", href: "/knowledge/interview-first-person/", desc: "文化審議会答申「敬語の指針」で面接にふさわしい一人称を確認し、御社・貴社、現職の上司や家族の呼び方を場面別の比較表に整理しました。令和7年度の国語に関する世論調査の数値も掲載しています。" },
      { name: "外資系IT企業の面接対策", href: "/knowledge/foreign-interview/", desc: "選考フローと各ラウンドの想定問答を解説します。" },
      { name: "英語面接の準備", href: "/knowledge/english-interview/", desc: "フレーズ例と想定問答で英語面接を乗り切ります。" },
      { name: "技術面接対策ガイド", href: "/knowledge/tech-interview/", desc: "よく聞かれる質問と回答の組み立て方です。" },
      { name: "行動面接（ビヘイビア）対策", href: "/knowledge/behavioral/", desc: "STARフレームワークでエピソードを構造化します。" },
      { name: "コーディングテスト対策", href: "/knowledge/coding-test/", desc: "出題傾向と当日までの準備計画です。" },
      { name: "AtCoderは転職で評価されるか", href: "/knowledge/atcoder-job-change/", desc: "AtCoder公式の色別の能力の目安とランキングの人数（当サイト集計）、AtCoderJobsの中途求人135件の必要ランクと提示年収、アルゴリズム実技検定（PAST）の級を整理しています。" },
      { name: "転職の適性検査とは", href: "/knowledge/aptitude-test/", desc: "SPI3（中途向けSPI３-G）・玉手箱Ⅲ・GAB・CABの測定内容と所要時間、SPI3の受検方式を公式情報で比較し、当サイト掲載96社の選考フローで適性検査の記載がある20社を集計しました。" },
      { name: "システムデザイン面接", href: "/knowledge/system-design/", desc: "設計力を問う面接の進め方と頻出論点です。" },
      { name: "Web面接の対策", href: "/knowledge/web-interview/", desc: "Zoom・Teams・Meetの公式の推奨帯域と動作環境を比較し、通信速度の目安や画面共有・トラブル時の備えを整理しました。" },
      { name: "転職の面接回数", href: "/knowledge/interview-count/", desc: "マイナビの2026年版調査から、IT・通信業の回数の内訳、規模・業種別の平均、内定までの日数を整理しました。" },
      { name: "面接に遅刻しそうなとき", href: "/knowledge/interview-late/", desc: "遅刻しそうなときの連絡手順と、鉄道9社のWeb遅延証明書の発行条件・掲載期間を比較しました。国土交通省の令和6年度データから、東京圏46路線で朝に10分を超える遅延が出た平日の割合も計算しています。" },
      { name: "面接で座右の銘・最近読んだ本を聞かれたら", href: "/knowledge/interview-motto-books/", desc: "厚生労働省が就職差別につながるおそれがあるとする14事項と労働局の不適切な質問例を対応表にし、令和6年度の854件の内訳、聞かれた場合の対応と相談先を整理しました。" },
      { name: "面接で健康状態を聞かれたら", href: "/knowledge/interview-health-condition/", desc: "状況別の答え方の例文と、既往歴の確認に対する厚生労働省の見解、入社時の健康診断との違いを整理しました。" },
      { name: "面接結果が来ないとき", href: "/knowledge/interview-result-waiting/", desc: "職業安定法施行規則でハローワーク紹介の求人者に課された採否の通知と、応募者本人への通知の定めが見当たらないことを確かめ、直接応募・ハローワーク・転職エージェント別の問い合わせ先と文例を整理しました。" },
    ],
  },
  {
    category: "年収・条件交渉",
    intro: "年代別の相場観と、年収を最大化するための交渉知識です。",
    items: [
      { name: "年収ダウン転職の判断軸", href: "/knowledge/salary-down/", desc: "下げてでも取るべきケースを生涯年収で判断します。" },
      { name: "30代エンジニアの年収相場", href: "/knowledge/salary-30s/", desc: "言語・職種・経験年数別に相場を分析します。" },
      { name: "40代エンジニアの年収戦略", href: "/knowledge/salary-40s/", desc: "年収維持・アップを実現する考え方です。" },
      { name: "転職で年収は上がる？", href: "/knowledge/salary-change/", desc: "年収アップの実態を公的データで確認します。" },
      { name: "金融系SEの年収", href: "/knowledge/finance-se-salary/", desc: "IT職種の賃金と、金融業・情報通信業の専門的・技術的職業従事者、銀行業・保険業・情報サービス業の賃金を賃金構造基本統計調査で集計します。" },
      { name: "エンジニアの給料は安いのか", href: "/knowledge/engineer-low-salary/", desc: "令和7年賃金構造基本統計調査で、ソフトウェア作成者の賃金を全職種・他の技術者と年齢階級別・企業規模別に比べました（当サイト算出）。" },
      { name: "給料が高い仕事ランキング", href: "/knowledge/high-paying-jobs-ranking/", desc: "令和7年賃金構造基本統計調査の職種（小分類）別の月給と賞与から全144職種の年収目安を当サイトで算出し、上位20職種とシステムコンサルタント・設計者などIT職種の順位を掲載しました。" },
      { name: "年収400万円の仕事一覧", href: "/knowledge/income-400man-jobs/", desc: "平均年収が400万円台の46職種を残業時間・平均年齢つきで比較し、エンジニアが届く年齢を統計で確認しました。" },
      { name: "ボーナスの平均", href: "/knowledge/bonus-average/", desc: "毎月勤労統計調査の2026年夏季賞与（1人平均44万8,765円、情報通信業79万3,224円）、経団連の大手企業集計、人事院勧告の支給月数、賃金構造基本統計調査の年齢別・職種別の年間賞与を当サイトで表にまとめました。" },
      { name: "休職中のボーナス", href: "/knowledge/bonus-during-leave/", desc: "休職中の賞与は就業規則の支給要件と算定方法で決まります。支給日在籍要件と出勤率90%条項の最高裁判例、育休を理由とする不利益な算定の禁止、賞与の社会保険料免除と傷病手当金との関係を法令で整理し、休職月数別の日割り試算を当サイトで計算しました。" },
      { name: "30歳の平均年収", href: "/knowledge/average-income-30/", desc: "国税庁の民間給与実態統計調査（令和7年分）の30〜34歳の平均給与と、賃金構造基本統計調査から当サイトが算出したソフトウェア作成者などIT職の年収目安を比べました。" },
      { name: "35歳の平均年収", href: "/knowledge/average-income-35/", desc: "国税庁の民間給与実態統計調査（令和7年分）の35〜39歳の平均給与を男女別に示し、賃金構造基本統計調査から企業規模別・IT職種別の年収目安を当サイトで算出しました。" },
      { name: "40代の平均年収", href: "/knowledge/average-income-40s/", desc: "国税庁の民間給与実態統計調査（令和7年分）の40〜44歳・45〜49歳の平均給与と、賃金構造基本統計調査から算出した男女別・学歴別・企業規模別・IT職種別の年収目安を掲載しています。" },
      { name: "50代の平均年収", href: "/knowledge/average-income-50s/", desc: "国税庁の民間給与実態統計調査（令和7年分）の50〜54歳・55〜59歳の平均給与を男女別に示し、賃金構造基本統計調査から企業規模別・IT職種別の年収目安と35〜39歳との差を当サイトで算出しました。" },
      { name: "50代女性の転職の実態", href: "/knowledge/women-50s-job-change/", desc: "令和7年雇用動向調査から、転職した50代女性の職種、前職と同じ職種の割合、辞めた理由、賃金の変化を整理します。" },
      { name: "25歳の平均年収", href: "/knowledge/average-income-25/", desc: "国税庁の民間給与実態統計調査（令和7年分）の25〜29歳の平均給与と、賃金構造基本統計調査から当サイトが算出した大学卒・IT職の年収目安をまとめました。" },
      { name: "男女別の平均年収", href: "/knowledge/average-income-gender/", desc: "国税庁の男女別・正社員別・年齢別の平均給与、賃金構造基本統計調査の男女間賃金格差、IT職の男女別の年収目安を公的統計で整理しました。" },
      { name: "派遣社員の平均年収", href: "/knowledge/dispatch-worker-income/", desc: "厚生労働省の2つの統計から年収の目安を試算し、18職種の賃金と5年間の推移を掲載しています。" },
      { name: "平均年収がおかしいと感じる理由", href: "/knowledge/average-income-median/", desc: "国税庁の給与階級別の人数から、年収の中央値と平均以下の人の割合を当サイトが推計しました。男女別と情報通信業の値も示します。" },
      { name: "平均月収", href: "/knowledge/average-monthly-income/", desc: "賃金構造基本統計調査の所定内給与額と毎月勤労統計調査の現金給与総額の違い、年齢別・男女別・IT職種別の月収を比べました。" },
      { name: "年収200万円の手取り", href: "/knowledge/take-home-200man/", desc: "令和8年分の給与所得控除74万円・基礎控除104万円で所得税が0円になる理由と、年収180万〜220万円の手取り早見表、所得税がかかり始める年収を当サイトで計算しました。" },
      { name: "年収300万円の手取り", href: "/knowledge/take-home-300man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の税制で、賞与の有無・40歳以上の場合と年収250万・350万円の手取りを当サイトで計算しました。" },
      { name: "年収350万円の手取り", href: "/knowledge/take-home-350man/", desc: "令和8年度の協会けんぽ（東京）の保険料率と令和8年分の所得税で、賞与の有無・40歳以上の介護保険料別に手取りを当サイトで計算し、年収300万・400万円と比べました。" },
      { name: "年収400万円の手取り", href: "/knowledge/take-home-400man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の税制で、賞与の有無・40歳以上の場合と年収450万・500万円の手取りを当サイトで計算しました。" },
      { name: "年収450万円の手取り", href: "/knowledge/take-home-450man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の所得税で、賞与の有無と40歳以上の手取りを当サイトで計算しました。" },
      { name: "年収500万円の手取り", href: "/knowledge/take-home-500man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の税制で、賞与の有無・40歳以上の場合と年収400万・600万円の手取りを当サイトで計算しました。" },
      { name: "年収550万円の手取り", href: "/knowledge/take-home-550man/", desc: "令和8年度の協会けんぽ（東京）の保険料率と令和8年分の税制で、年収550万円の手取りと賞与の配分7通りの差、手取りが減る年収546万円の境目を当サイトで計算しました。" },
      { name: "年収600万円の手取り", href: "/knowledge/take-home-600man/", desc: "年収600万円の手取りを賞与の有無・年齢別に当サイトで計算し、月の手取りと、年収582万円・618万円で手取りが減る境目を示しています。" },
      { name: "年収650万円の手取り", href: "/knowledge/take-home-650man/", desc: "年収650万円の手取りを賞与の有無・年齢別に当サイトで計算し、月給54万5,000円と年収約665万5,600円で手取りが減る境目を示しています。" },
      { name: "年収700万円の手取り", href: "/knowledge/take-home-700man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の税制で、賞与の有無・40歳以上の場合と年収600万・800万円の手取りを当サイトで計算しました。" },
      { name: "年収750万円の手取り", href: "/knowledge/take-home-750man/", desc: "令和8年度の協会けんぽ（東京）の保険料率と令和8年分の所得税で、控除の内訳・40歳以上の介護保険料・賞与の配分による違いを当サイトで計算し、年収700万・800万円と比べました。" },
      { name: "年収800万円の手取り", href: "/knowledge/take-home-800man/", desc: "令和8年度の協会けんぽ（東京）・厚生年金・雇用保険の料率と令和8年分の税制で、賞与の有無・40歳以上の場合と、給与所得控除・基礎控除が切り替わる年収850万円前後の手取りを当サイトで計算しました。" },
      { name: "年収900万円の手取り", href: "/knowledge/take-home-900man/", desc: "給与所得控除の上限195万円と基礎控除62万円を反映し、賞与の有無・40歳以上の手取りと、所得税の税率が23％・33％に上がる年収の目安、年収850万〜1000万円の比較を当サイトで計算しました。" },
      { name: "年収950万円の手取り", href: "/knowledge/take-home-950man/", desc: "年収950万円の手取りを賞与・年齢・扶養別に当サイトで計算し、手取りが一時的に下がる年収924万円・972万円の境目と、共働きとの差も示しました。" },
      { name: "年収1000万円の手取り", href: "/knowledge/take-home-1000man/", desc: "給与所得控除の上限195万円・厚生年金の標準報酬月額の上限65万円・基礎控除62万円を反映し、賞与の有無と年収800万・1200万円の手取りを当サイトで計算しました。" },
      { name: "年収1100万円の手取り", href: "/knowledge/take-home-1100man/", desc: "賞与の配分・年齢別の手取りと、配偶者控除が38万円から26万円に減る境目、共働き550万円ずつとの差を当サイトが計算しています。" },
      { name: "年収1200万円の手取り", href: "/knowledge/take-home-1200man/", desc: "厚生年金の標準報酬月額の上限65万円・給与所得控除の上限195万円を反映し、賞与の有無と年収1100万・1300万円の手取りを当サイトで計算しました。" },
      { name: "年収1300万円の手取り", href: "/knowledge/take-home-1300man/", desc: "所得税33％の区分の手前にあたる年収1300万円の手取りを、賞与の有無・40歳以上・扶養の有無別に当サイトで計算し、1200万・1400万円との差も示しました。" },
      { name: "年収1400万円の手取り", href: "/knowledge/take-home-1400man/", desc: "所得税33％の区分に入る年収、扶養・共働きによる手取りの差、手取りが下がる年収の境目を当サイトが計算しています。" },
      { name: "年収1500万円の手取り", href: "/knowledge/take-home-1500man/", desc: "所得税33％の区分と健康保険・厚生年金の上限を反映し、賞与の有無と年収1400万〜2000万円の手取りを当サイトで計算しました。" },
      { name: "年収1600万円の手取り", href: "/knowledge/take-home-1600man/", desc: "賞与の配分、年齢、子どもの扶養による手取りの差と、健康保険の等級が上がり手取りが下がる年収の境目を当サイトが計算しています。" },
      { name: "年収1700万円の手取り", href: "/knowledge/take-home-1700man/", desc: "年収1700万円の手取りを賞与・年齢・扶養別に当サイトで計算し、共働き850万円ずつとの差（年約127万円）と、手取りが下がる境目も示しました。" },
      { name: "年収1800万円の手取り", href: "/knowledge/take-home-1800man/", desc: "所得税33％の区分、健康保険の標準報酬月額の上限、手取りが下がる年収の境目を、令和8年分の控除と協会けんぽの料率で当サイトが計算しています。" },
      { name: "年収2000万円の手取り", href: "/knowledge/take-home-2000man/", desc: "給与所得控除と社会保険料の上限を反映し、賞与の配分、使えない控除、確定申告の条件、昇給時の手取りの増え方を整理しています。" },
      { name: "年収2000万円の割合", href: "/knowledge/annual-income-2000man-ratio/", desc: "国税庁の統計から年収2,000万円を超える人の割合を当サイトで集計し、男女別・役員と正社員別・業種別の比率と10年の推移を示しています。" },
      { name: "年収3000万円の手取り", href: "/knowledge/take-home-3000man/", desc: "所得税40％の区分と基礎控除・調整控除がなくなる影響を反映し、年収2000万〜3500万円の手取りと、年収2,695万円前後で手取りが減る範囲を当サイトで計算しました。" },
      { name: "手取り25万円に必要な年収", href: "/knowledge/net-25man-annual-income/", desc: "月の手取り25万円に必要な年収と月収を当サイトで逆算し、手取り22万〜28万円の早見表と、賞与がある場合・入社1年目の場合の月給も示しました。" },
      { name: "手取り40万円に必要な年収", href: "/knowledge/net-40man-annual-income/", desc: "月の手取り30万〜50万円に必要な年収を当サイトで逆算し、標準報酬月額の等級の境目で手取りが下がる年収帯も示しました。" },
      { name: "手取り55万円に必要な年収", href: "/knowledge/net-55man-annual-income/", desc: "月の手取り55万円に必要な年収を当サイトで逆算し、手取り45万〜65万円の早見表と厚生年金の上限引上げ後の必要年収も示しました。" },
      { name: "月収25万円の手取り", href: "/knowledge/net-monthly-25man/", desc: "額面の月収25万円の手取りを当サイトが計算しました。独身・40歳未満で給与明細の手取りは約19.8万円、住民税のない入社1年目は約20.7万円です。40歳以上・扶養1人・月収20万〜30万円との比較、源泉徴収と年末調整の差も掲載しています。" },
      { name: "月収30万円の手取り", href: "/knowledge/net-monthly-30man/", desc: "額面の月収30万円の手取りを年齢・扶養・住民税の有無別に当サイトが計算しました。賞与込みの年収別の手取りも掲載しています。" },
      { name: "月収35万円の手取り", href: "/knowledge/net-monthly-35man/", desc: "額面の月収35万円の手取りを年齢・扶養別に計算し、標準報酬月額の等級の境目で月収34.9万円より手取りが減る点を当サイトの計算で示しています。" },
      { name: "月収45万円の手取り", href: "/knowledge/net-monthly-45man/", desc: "額面の月収45万円の手取りを年齢・扶養・住民税の有無別に計算し、賞与込みの年収別の手取りと、手取り45万円に必要な月収を示しています。" },
      { name: "月収60万円の手取り", href: "/knowledge/net-monthly-60man/", desc: "額面の月収60万円の手取りを当サイトが計算しました。独身・40歳未満で給与明細の手取りは約45.1万円、住民税のない入社1年目は約48.4万円です。40歳以上・扶養1人・月収50万〜70万円との比較、基礎控除の加算が変わる境目も掲載しています。" },
      { name: "月収65万円の手取り", href: "/knowledge/net-monthly-65man/", desc: "額面の月収65万円（年収780万円）の手取りを当サイトで計算し、昇給しても手取りが減る標準報酬月額の境目と、月収60万〜80万円との比較を示しました。" },
      { name: "月収70万円の手取り", href: "/knowledge/net-monthly-70man/", desc: "額面の月収70万円の手取りを当サイトが計算しました。住民税の有無・年齢・扶養別の金額と、賞与込みの年収別の手取り、厚生年金の上限引上げ後の試算を掲載しています。" },
      { name: "月収75万円の手取り", href: "/knowledge/net-monthly-75man/", desc: "額面の月収75万円（年収900万円）の手取りと、2027年9月から始まる厚生年金の上限引上げによる手取りの減少額を当サイトで計算しています。" },
      { name: "月収80万円の手取り", href: "/knowledge/net-monthly-80man/", desc: "額面の月収80万円（年収960万円）の手取りを当サイトが計算しました。独身・40歳未満で給与明細の手取りは約58.4万円です。厚生年金の上限65万円による効果、所得金額調整控除、月収70万〜90万円との比較も掲載しています。" },
      { name: "月収90万円の手取り", href: "/knowledge/net-monthly-90man/", desc: "額面の月収90万円（年収1,080万円）の手取りを当サイトで計算し、所得税23％の区分と配偶者控除の減額が始まる境目、月収80万〜100万円との比較を示しました。" },
      { name: "月収100万円の手取り", href: "/knowledge/net-monthly-100man/", desc: "額面の月収100万円の手取りを当サイトが計算しました。独身・40歳未満の給与明細の手取りは約71.3万円、40歳以上は約70.8万円です。厚生年金の上限引上げ（2027年9月から）の影響と月収80万〜120万円との比較も掲載しています。" },
      { name: "年収交渉テクニック", href: "/knowledge/salary-negotiation/", desc: "オファー後に条件を引き上げる進め方です。" },
      { name: "複数オファーの比較方法", href: "/knowledge/offer-compare/", desc: "年収だけで決めないための比較軸です。" },
      { name: "企業選びで重視すること", href: "/knowledge/company-selection-criteria/", desc: "令和7年転職者実態調査で転職者が勤め先を選んだ理由を30代・40代の年齢別、令和2年との比較、役職・企業規模別に当サイトで集計し、辞めた理由と並べて整理しています。" },
      { name: "カウンターオファーへの対応", href: "/knowledge/counter-offer/", desc: "現職からの引き止めへの向き合い方です。" },
    ],
  },
  {
    category: "エージェント・求人探し",
    intro: "エージェントの選び方・使い方から、直接応募・スカウトまでを解説します。",
    items: [
      { name: "エージェントを使わない転職", href: "/knowledge/no-agent/", desc: "直接応募・リファラルで自力転職する進め方と注意点です。" },
      { name: "転職サイトとエージェントの違い", href: "/knowledge/site-vs-agent/", desc: "仕組みの違いと比較表、状況別の使い分けを解説します。" },
      { name: "エージェントの断り方・退会方法", href: "/knowledge/agent-decline/", desc: "求人を断る・退会の場面別メール例文です。" },
      { name: "IT転職エージェントの選び方", href: "/knowledge/how-to-choose/", desc: "確認すべき5つのチェックポイントです。" },
      { name: "エージェントは複数登録すべき？", href: "/knowledge/multiple-agents/", desc: "3社併用が基本とされる理由です。" },
      { name: "転職の複数応募と応募数の平均", href: "/knowledge/multiple-applications/", desc: "マイナビの2026年調査から、エンジニア職の応募数18.3件と書類通過・面接・内定の件数、並行して進める件数の目安を整理しました。" },
      { name: "同じ企業への複数応募・再応募", href: "/knowledge/same-company-reapply/", desc: "IT企業など15社・機関の公式採用FAQから、複数ポジションへの同時応募の可否と再応募までの期間（90日〜1年）を比較しています。" },
      { name: "書類選考が通らないときの見直し方", href: "/knowledge/document-screening-fail/", desc: "マイナビの2026年調査のエンジニア職の書類通過率と、企業が選考で気にする前職の在籍期間・転職回数を整理し、通過に必要な応募数を当サイトで計算しました。" },
      { name: "エージェント初回面談の準備", href: "/knowledge/agent-first-meeting/", desc: "初回で伝えるべきこと・聞くべきことです。" },
      { name: "転職エージェントに相談だけはできる？", href: "/knowledge/agent-consult-only/", desc: "職業安定法の手数料の規定と令和6年度の求職者手数料の実績（当サイト算出）、主要8社の公式ページの利用条件・費用・退会方法を比較します。" },
      { name: "非公開求人とは", href: "/knowledge/hidden-job-postings/", desc: "非公開求人の意味と法令上の扱い（法令上の用語ではないこと）を整理し、リクルートエージェントやマイナビ転職AGENTなどの公表数から非公開の比率を当サイトで計算しました。企業が非公開にする理由と、紹介を受ける条件も掲載しています。" },
      { name: "人材紹介会社とは", href: "/knowledge/recruitment-agency/", desc: "人材紹介会社（有料職業紹介事業者）の定義を職業安定法の条文で整理し、許可の要件・有効期間、上限制・届出制の手数料、許可番号の見方と、令和6年度の事業所数・手数料内訳の集計を掲載します。" },
      { name: "転職エージェントの仕事内容", href: "/knowledge/agent-job/", desc: "キャリアアドバイザーの業務の流れを職業安定法の義務と対応させ、職業紹介責任者の人数と、令和6年度職業紹介事業報告からIT職の就職1件あたり手数料を当サイトが算出しています。" },
      { name: "エージェントに断られたら", href: "/knowledge/agent-rejection/", desc: "登録を断られたときの原因と対処です。" },
      { name: "スカウトサービスの使い方", href: "/knowledge/scout/", desc: "スカウト型で効率的に求人を集めます。" },
      { name: "ビズリーチのビジネスモデル", href: "/knowledge/bizreach-business-model/", desc: "ビジョナルの有価証券報告書から、企業・ヘッドハンター・求職者それぞれから受け取る料金、セグメント別の売上・利益とKPIを整理しています。" },
      { name: "直接応募という選択肢", href: "/knowledge/direct-apply/", desc: "エージェントを使わない応募の是非です。" },
      { name: "リファラル採用の活かし方", href: "/knowledge/referral/", desc: "知人経由の転職のメリットと注意点です。" },
      { name: "企業分析のやり方", href: "/knowledge/company-research/", desc: "有価証券報告書の読む場所と、EDINET・しょくばらぼなど公的データベース5つの使い分けです。" },
      { name: "SESの見分け方", href: "/knowledge/ses-identify/", desc: "求人票で見る欄と、37号告示・疑義応答集38問の集計から、契約と実態を面接で確かめる項目を整理します。" },
    ],
  },
  {
    category: "転職プロセス・スケジュール",
    intro: "計画立案から退職・入社後の立ち上がりまでの全工程です。",
    items: [
      { name: "退職理由の伝え方", href: "/knowledge/resignation-reason/", desc: "本音から建前への言い換えと例文で、円満退職を目指します。" },
      { name: "転職理由ランキング", href: "/knowledge/job-change-reason-ranking/", desc: "厚生労働省の令和7年転職者実態調査と雇用動向調査から、転職理由の順位を男女別に整理し、直前の勤め先が情報通信業の転職者の順位と令和2年調査との比較を当サイトで集計しました。" },
      { name: "内定承諾の期限と延長", href: "/knowledge/offer-deadline/", desc: "承諾期限の目安と延長の頼み方をメール例文付きで解説します。" },
      { name: "内定と内々定の違い", href: "/knowledge/naitei-vs-nainaitei/", desc: "最高裁の大日本印刷事件と福岡高裁のコーセーアールイー事件の判決文をもとに、内々定・内定・内定承諾・入社の各時点で取り消せる範囲と辞退できる範囲を整理しました。" },
      { name: "オファー面談で聞くこと", href: "/knowledge/offer-meeting/", desc: "労基則第5条の明示事項14項目に対応させた確認表で、内定後・承諾前に確かめる条件を整理します。" },
      { name: "内定辞退の伝え方", href: "/knowledge/offer-decline/", desc: "メール例文と電話トークで、角を立てずに辞退する方法を解説します。" },
      { name: "リファレンスチェックの対策", href: "/knowledge/reference-check/", desc: "仕組み・同意原則・推薦者選びと準備リストです。" },
      { name: "入社前の準備チェックリスト", href: "/knowledge/pre-onboarding/", desc: "提出書類・年金や保険の手続き・初日準備を網羅しています。" },
      { name: "退職証明書とは", href: "/knowledge/taishoku-shomeisho/", desc: "労働基準法22条の記載事項・請求期限（退職時から2年）、厚生労働省のモデル様式、離職票・源泉徴収票との違いを整理しました。" },
      { name: "依願退職とは", href: "/knowledge/igan-taishoku/", desc: "依願退職は法令上の定義がない言葉で、法律上は辞職か合意退職として扱われます。退職勧奨・解雇との違い、撤回できる時期、雇用保険の給付制限と特定受給資格者の区分、公務員の「辞職」を条文で整理しました。" },
      { name: "早期退職の理由の伝え方", href: "/knowledge/early-retirement-reason/", desc: "面接・履歴書・退職届の文例と、早期退職優遇制度・希望退職・退職勧奨で異なる雇用保険の扱い、退職給付額の統計を整理しました。" },
      { name: "退職理由が家庭の事情のとき", href: "/knowledge/resignation-family-reasons/", desc: "介護・育児・配偶者の転勤で退職するときの文例と、特定理由離職者に当たる範囲、家庭の事情で離職した人の割合を整理しました。" },
      { name: "退職届の郵送", href: "/knowledge/resignation-letter-mail/", desc: "退職届は郵送でも到達した時点で効力が生じます（民法97条）。定形郵便・特定記録・簡易書留・一般書留・配達証明・内容証明の料金と記録に残る範囲、長形3号・4号に入るかの検算を整理しました。" },
      { name: "契約社員の退職届の書き方", href: "/knowledge/contract-employee-resignation/", desc: "契約期間満了・期間途中・1年経過後の退職を民法・労働基準法の条文で区別し、状況別の文例と失業保険の扱いを比較表にまとめました。" },
      { name: "解雇予告とは", href: "/knowledge/dismissal-notice/", desc: "解雇は少なくとも30日前の予告か、不足日数分の平均賃金（解雇予告手当）の支払いが必要です。予告日数と手当日数の早見表、月給30万〜50万円での当サイト試算、試用期間などの適用除外と除外認定を条文で整理しました。" },
      { name: "離職票が届かないときの対処", href: "/knowledge/rishokuhyo-not-arrived/", desc: "会社の提出期限（離職日の翌々日から10日以内）、確認する時期と相手、マイナポータルでの受取り条件を雇用保険法施行規則と厚生労働省の案内で確認しました。" },
      { name: "雇用保険被保険者証と転職", href: "/knowledge/employment-insurance-card/", desc: "転職先に被保険者証を出す理由（被保険者番号の引継ぎ）、会社保管の確認、紛失時の再交付の窓口・郵送・電子申請と必要書類、マイナポータルでの番号確認を雇用保険法施行規則と公式案内で整理しました。" },
      { name: "休職中の転職活動", href: "/knowledge/kyushoku-job-change/", desc: "休職中の転職活動で確認したい就業規則・傷病手当金の継続給付・退職日の注意点・失業保険の受給期間延長を、協会けんぽの案内と条文で整理しています。" },
      { name: "ボーナス時期と転職タイミング", href: "/knowledge/bonus-timing/", desc: "賞与支給日からの逆算で不利にならない時期を判断します。" },
      { name: "年末年始の転職活動", href: "/knowledge/year-end-job-hunting/", desc: "一般職業紹介状況から12月・1月の新規求人数と求職申込を月別に指数化し、冬の賞与、行政機関の年末年始の休日、休み中に進めることを整理しています。" },
      { name: "退職予定者のボーナス減額", href: "/knowledge/bonus-reduction-resignation/", desc: "退職予定を理由とする賞与の減額を2割までとした裁判例と支給日在籍要件、減額の試算表、退職を伝える前の確認手順を整理しました。" },
      { name: "転職スケジュール", href: "/knowledge/timeline/", desc: "3ヶ月で内定を取るための計画表です。" },
      { name: "転職活動は会社にバレる？", href: "/knowledge/job-site-privacy/", desc: "勤務先に知られる主な経路と、7サービスの企業ブロック機能（対象・件数上限・関連会社の扱い）を公式ヘルプで比較します。" },
      { name: "キャリアプランの立て方", href: "/knowledge/career-plan/", desc: "中長期の目標から逆算する設計法です。" },
      { name: "キャリアプランシートの書き方", href: "/knowledge/career-plan-sheet/", desc: "厚生労働省の様式の5欄に書く内容と、公式記入例36件の文字数の集計、エンジニアの記入例をまとめました。" },
      { name: "退職の進め方", href: "/knowledge/resignation/", desc: "引き止め対策・引き継ぎの実務ガイドです。" },
      { name: "入社後の立ち上がり方", href: "/knowledge/onboarding/", desc: "新環境でスムーズに馴染むコツです。" },
      { name: "入社後90日プラン", href: "/knowledge/first-90days/", desc: "最初の90日で信頼を築く動き方です。" },
      { name: "試用期間の注意点", href: "/knowledge/probation/", desc: "試用期間で評価される行動と落とし穴です。" },
      { name: "体験入社とは", href: "/knowledge/taiken-nyusha/", desc: "労働者に当たるかの判断要素を公的報告で整理し、令和8年度の最低賃金から体験期間の賃金の下限を当サイトで算出しました。" },
    ],
  },
  {
    category: "働き方・キャリア観",
    intro: "雇用形態・働く場所・ワークライフバランスの選択肢です。",
    items: [
      { name: "受託開発と自社開発の違い", href: "/knowledge/ukeoi-vs-jisha/", desc: "仕事・年収・働き方を中立比較し相性で選びます。" },
      { name: "出向とは", href: "/knowledge/shukko/", desc: "在籍型出向と転籍・派遣・請負の違い、給料と社会保険の扱い、出向命令の有効・無効が分かれた裁判例を厚生労働省の資料で整理しました。" },
      { name: "グループ会社への転職", href: "/knowledge/group-company-job-change/", desc: "出向・転籍・自己応募の違いと、有給休暇・雇用保険・退職金が引き継がれるかを法令で整理しました。" },
      { name: "引き抜き転職は違法か", href: "/knowledge/poaching-job-change/", desc: "誘われた側と誘う側のリスクを4件の裁判例で整理し、派遣とSESの引き抜き禁止の違い、応じる前の確認項目を掲載しています。" },
      { name: "終身雇用制度とは", href: "/knowledge/lifetime-employment/", desc: "解雇と定年の法律、勤続10年以上の割合の国際比較、情報通信業の定年の実態を公的資料で整理しました。" },
      { name: "フリーランスvs正社員", href: "/knowledge/freelance-vs-fulltime/", desc: "ミドルはどちらが得かを比較します。" },
      { name: "リモートワーク転職", href: "/knowledge/remote-work/", desc: "フルリモート求人の探し方と現実です。" },
      { name: "ワークライフバランス", href: "/knowledge/work-life-balance/", desc: "働き方を軸にした転職先の選び方です。" },
      { name: "サバティカル休暇とは", href: "/knowledge/sabbatical-leave/", desc: "法律で義務付けられていない特別休暇としての位置づけ、令和7年就労条件総合調査の導入割合と情報通信業の値、厚生労働省の事例、有給・無給など転職時に確かめる点を整理しました。" },
      { name: "裁量労働制とは", href: "/knowledge/discretionary-work/", desc: "専門業務型・企画業務型の対象業務、2024年4月の改正（本人同意）、フレックスタイム制・固定残業代との違いを整理しました。" },
      { name: "時差出勤とフレックスの違い", href: "/knowledge/staggered-work-flextime/", desc: "始業時刻の決め方、残業代の計算、労使協定の要否を比較し、同じ働き方での残業時間の計算例を掲載しています。" },
      { name: "年俸制とは", href: "/knowledge/nenpousei/", desc: "労働基準法24条・37条、年俸を分割した賞与部分の割増賃金の扱い（平12.3.8基収78号）、裁量労働制・管理監督者との違い、導入企業の割合を公的資料で整理しました。" },
      { name: "職能給とは（職務給との違い）", href: "/knowledge/shokunoukyu/", desc: "職能給と職務給の違いを比較表で整理し、基本給の決定要素の企業割合を情報通信業・企業規模別に令和4年就労条件総合調査から抽出しています。" },
      { name: "サービス残業は違法", href: "/knowledge/service-zangyo/", desc: "労働基準法24条・37条、厚生労働省の賃金不払の監督指導結果の推移、未払いの割増賃金の計算式と請求期限（当分の間3年）を整理しました。" },
      { name: "仕事の持ち帰りは労働時間か", href: "/knowledge/work-at-home-overtime/", desc: "持ち帰り残業が労働時間に当たる条件を、厚労省の参考事例集にあるウェブデザイナー・IT技術者の事例で整理しています。" },
      { name: "残業45時間は違法か", href: "/knowledge/overtime-45-hours/", desc: "月45時間は36協定の原則の上限です。労働基準法36条の条文、1日あたりの換算表、月給別の残業代の試算、情報通信業の平均残業時間との比較を掲載しています。" },
      { name: "労働法とは", href: "/knowledge/labor-law/", desc: "労働法は労働関係法令の総称です。主要18法令の法令番号・公布日・最終改正の施行日をe-Gov法令APIで取得した一覧と、転職・退職の場面ごとに関係する条文を整理しています。" },
      { name: "雇い止め（雇止め）とは", href: "/knowledge/yatoidome/", desc: "雇止めの予告・理由の明示、労働契約法19条の2つの類型と判断要素、失業保険の離職区分を契約パターン別の早見表で整理し、令和7年度の相談件数も掲載しています。" },
      { name: "人事異動は断れるか", href: "/knowledge/refuse-personnel-transfer/", desc: "東亜ペイント事件・滋賀県社会福祉協議会事件の最高裁判決と育児・介護休業法26条から断れる場合を判断表で整理し、配置転換の相談件数の10年間の推移を当サイトで集計しています。" },
      { name: "IT業界はブラックか", href: "/knowledge/it-industry-working-conditions/", desc: "情報通信業の労働時間・残業・離職率・有給取得率を厚労省の統計で16産業と比べ、白書の調査結果と見分け方を整理します。" },
      { name: "ブラック企業の見分け方", href: "/knowledge/black-company/", desc: "厚生労働省の公表事案410件の分類結果と、求人票・面接・労働条件通知書で確認する項目を段階別にご説明します。" },
      { name: "SEのやりがい", href: "/knowledge/se-yarigai/", desc: "厚労省の転職者実態調査で、情報通信業の転職者の仕事内容への満足度と11項目の16産業中の順位を集計します。" },
      { name: "IT人材の需要", href: "/knowledge/it-jinzai-demand/", desc: "経済産業省の需給試算の前提と9通りの結果、ハローワークの有効求人倍率と情報通信業の就業者数の推移（当サイト集計）を整理します。" },
      { name: "スタートアップvs大企業", href: "/knowledge/startup-vs-enterprise/", desc: "規模で変わる働き方とリスクです。" },
      { name: "マネジメントへの道", href: "/knowledge/management/", desc: "プレイヤーから管理職への移行の進め方です。" },
      { name: "管理職はどこからか", href: "/knowledge/kanrishoku/", desc: "賃金構造基本統計調査の課長級の定義、労働基準法の管理監督者、労働組合法の3つの基準で整理し、令和7年の役職別賃金から年収目安を算出します。" },
      { name: "CxOとは", href: "/knowledge/cxo/", desc: "CEO・CTO・CHROなどの意味と会社法上の役員との違いを整理し、IT関連4社の役員一覧で確認した19種類の役職名を比較します。" },
      { name: "継続的な学習戦略", href: "/knowledge/continuous-learning/", desc: "働きながらスキルを伸ばす方法です。" },
      { name: "プログラマーの勉強時間", href: "/knowledge/study-time/", desc: "社会生活基本調査で技術者の1日の学習時間と学習した人の割合を集計し、IPA調査の年間学習時間と並べます。" },
    ],
  },
  {
    category: "悩み・メンタル",
    intro: "転職にまつわる不安・後悔・燃え尽きとの向き合い方です。",
    items: [
      { name: "転職への不安との向き合い方", href: "/knowledge/anxiety/", desc: "不安を5つに分解し行動に変える整理フレームです。" },
      { name: "転職のモチベーション維持", href: "/knowledge/motivation/", desc: "活動を続ける気持ちの保ち方です。" },
      { name: "転職の後悔を防ぐには", href: "/knowledge/regret/", desc: "後悔しがちなパターンと回避策です。" },
      { name: "バーンアウト（燃え尽き）対策", href: "/knowledge/burnout/", desc: "消耗した状態からの立て直し方です。" },
      { name: "インポスター症候群", href: "/knowledge/imposter-syndrome/", desc: "「自分なんて」と感じる心理への対処です。" },
      { name: "転職回数は多いと不利？", href: "/knowledge/job-hopping/", desc: "回数が多くても評価されるための見せ方です。" },
      { name: "SEのメンタルヘルス不調の実態", href: "/knowledge/se-mental-health/", desc: "メンタル不調による休業・退職がいた事業所の割合を厚労省統計で17産業と比べ、ストレスチェック制度と公的な相談窓口を整理します。" },
      { name: "ハラスメントの種類", href: "/knowledge/harassment-types/", desc: "法律で防止措置が義務づけられた6種類の根拠条文（2026年10月改正の新旧）、パワハラの6類型、労働局への相談件数3年分を当サイトで整理しました。" },
      { name: "職場の人間関係のストレス", href: "/knowledge/workplace-relationship-stress/", desc: "対人関係のストレスを感じる人の割合を厚労省統計で性別・年齢・就業形態別に比べ、転職理由での順位、いじめ・嫌がらせの相談件数、公的な相談窓口を整理しました。" },
      { name: "職場の孤独", href: "/knowledge/workplace-loneliness/", desc: "内閣府の全国調査（令和7年）から、正社員・年代別の孤独感の割合、転職との関係、相談先を整理しています。" },
    ],
  },
  {
    category: "属性・ライフステージ別",
    intro: "年代・家庭・海外経験など、立場ごとの転職事情です。",
    items: [
      { name: "30代未経験からの転職", href: "/knowledge/inexperienced-30s/", desc: "成功パターンと現実的な注意点です。" },
      { name: "40代未経験の転職", href: "/knowledge/inexperienced-40s/", desc: "厚生労働省の統計から、職種を変えた40代の割合、経験0年の賃金の職種別比較、IT職の入口、45歳で変わる支援制度を整理しています。" },
      { name: "専門卒の転職データ", href: "/knowledge/senmon-sotsu-job-change/", desc: "厚生労働省の令和7年の2つの調査から、転職で賃金が上がった割合と、情報通信業の年代別年収・大学卒との差を当サイトで集計しました。" },
      { name: "40代エンジニア転職の現実", href: "/knowledge/40s-reality/", desc: "データで見る実態と成功戦略です。" },
      { name: "年齢による不利は本当か", href: "/knowledge/age-discrimination/", desc: "年齢ハードルの実態と乗り越え方です。" },
      { name: "セカンドキャリアの設計", href: "/knowledge/second-career/", desc: "ミドル以降の新たなキャリアの作り方です。" },
      { name: "キャリアチェンジとは", href: "/knowledge/career-change/", desc: "雇用動向調査と転職者実態調査から、職業大分類を変えた転職者の割合を年齢別に当サイトが集計し、専門的・技術的職業の出入りと、難しいと言われる理由を公的統計で確認しています。" },
      { name: "上京して転職する場合の年収と家賃", href: "/knowledge/move-to-tokyo-job-change/", desc: "46道府県と東京都について、エンジニアの年収の差と1人世帯の家賃の差を公的統計から当サイトで試算しています。" },
      { name: "転職と引越しのタイミング", href: "/knowledge/job-change-moving-timing/", desc: "住民票・国民健康保険の14日以内の届出、住民税の1月1日基準、雇用保険の移転費、会社負担の引越し費用の課税を整理し、退職前・入社前・入社後の3パターンの期限を当サイトが計算しています。" },
      { name: "家庭と両立する転職", href: "/knowledge/family/", desc: "家族がいる人の意思決定と進め方です。" },
      { name: "育休明けの転職", href: "/knowledge/job-change-after-childcare-leave/", desc: "育児休業給付金は休業開始時に退職予定がなければ返還不要です。転職先で入社1年未満の方が労使協定で除外されうる制度を入社からの期間別に表にし、保育園の届出の違いを3区の公式ページで比べました。" },
      { name: "結婚と転職のタイミング", href: "/knowledge/marriage-job-change-timing/", desc: "結婚の前後で転職する場合の育児休業・育児休業給付の勤続要件、扶養・氏名変更の手続きを法令で確認し、出産予定日から逆算した入社時期の早見表を当サイトが作成しています。" },
      { name: "産休を定める法律", href: "/knowledge/maternity-leave-law/", desc: "産前6週間・産後8週間の休業（労働基準法65条）、解雇制限、出産手当金・出産育児一時金、社会保険料の免除を条文で整理し、出産予定日別の休業期間と出産手当金の試算表を当サイトで作成しました。" },
      { name: "有給休暇が取れないとき", href: "/knowledge/paid-leave-not-granted/", desc: "会社が日程を変更できる条件と年5日の取得義務、令和7年の監督指導での違反件数、業種別の取得率、相談の手順をまとめています。" },
      { name: "妊娠中の転職", href: "/knowledge/job-change-while-pregnant/", desc: "産休・出産手当金・育休・育児休業給付金の勤続条件を条文で整理し、入社した妊娠週数別の早見表と、選考で妊娠を伝えるときの考え方を掲載しています。" },
      { name: "育休中の転職", href: "/knowledge/job-change-during-childcare-leave/", desc: "給付金が退職日まで支給される条件、月給別の給付額の早見表、保育園の退園条件、退職までの手順を公的資料で整理しています。" },
      { name: "女性エンジニアの転職", href: "/knowledge/woman-engineer/", desc: "女性ならではの観点とキャリア設計です。" },
      { name: "障害のある人の転職", href: "/knowledge/disability/", desc: "配慮事項と働きやすい環境の探し方です。" },
      { name: "海外で働くという選択", href: "/knowledge/overseas/", desc: "海外エンジニア就労の現実と準備です。" },
      { name: "シリコンバレーのエンジニアの年収", href: "/knowledge/silicon-valley-salary/", desc: "米国労働統計局OEWSの都市圏別データで、サンノゼ・サンフランシスコ・全米の職種別年収と全米比（当サイト算出）を整理します。" },
      { name: "日本へ帰国してのキャリア", href: "/knowledge/return-japan/", desc: "海外経験を活かした帰国後の転職の進め方です。" },
      { name: "UI/UXキャリアの考え方", href: "/knowledge/uiux/", desc: "デザイン領域への関わり方とキャリアです。" },
      { name: "UIとUXの違い", href: "/knowledge/ui-ux-difference/", desc: "IPA・デジタル庁の資料の定義と比較表、具体例で違いを整理し、評価方法と担当職種、IPA資料での使われ方の集計を掲載しています。" },
    ],
  },
  {
    category: "お金・税金・社会保険",
    intro: "転職・独立に伴うお金の手続き。税・社会保険・年金を公的情報ベースで整理します。",
    items: [
      { name: "インボイス制度とフリーランス", href: "/knowledge/invoice/", desc: "免税/課税の選択・2割特例と3割特例・経過措置を国税庁情報で解説します。" },
      { name: "開業届の出し方", href: "/knowledge/kaigyo/", desc: "提出期限・提出先と青色申告承認申請の同時提出を解説します。" },
      { name: "iDeCo・企業型DCと転職", href: "/knowledge/ideco/", desc: "転職時の移換手続きと6か月放置の自動移換リスクです。" },
      { name: "財形貯蓄制度と転職", href: "/knowledge/zaikei/", desc: "一般・年金・住宅の3種類の要件と非課税550万円の枠、転職先に制度がある場合の2年以内の手続と、ない場合の課税を法令で整理しました。令和6年の導入率（情報通信業35.5％）も掲載しています。" },
      { name: "退職後の国民年金の免除", href: "/knowledge/kokumin-nenkin-menjo/", desc: "失業の特例の条件と必要書類、配偶者がいる場合の審査、免除で減る年金額の当サイト計算を掲載しています。" },
      { name: "転職と住宅ローン", href: "/knowledge/job-change-housing-loan/", desc: "国土交通省の令和7年度調査で勤続年数・年収・返済負担率を審査項目とする金融機関の割合を前年度と比べ、【フラット３５】の総返済負担率の基準と転職者の年収の計算方法、年収500万〜900万円の借入額の目安を当サイトで計算しました。" },
      { name: "失業保険の受給と転職", href: "/knowledge/unemployment-insurance/", desc: "自己都合/会社都合の給付制限・受給期間と転職活動です。" },
      { name: "求職とは", href: "/knowledge/kyushoku/", desc: "職業安定法・雇用保険法での求職の意味、失業の認定で求職活動実績になるもの・ならないもの、在職者・離職者別の新規求職申込件数を当サイトが集計しています。" },
      { name: "再就職手当の条件", href: "/knowledge/reemployment-allowance/", desc: "厚生労働省Q&Aの支給要件8項目、支給率70％・60％の境目、計算用の日額上限と所定給付日数90・120・150日の計算例を整理しました。" },
      { name: "失業保険の受給中に扶養に入れるか", href: "/knowledge/unemployment-insurance-fuyou/", desc: "日本年金機構の基準（基本手当日額3,611円以下）、待期期間中の扱い、国民年金第3号被保険者、配偶者控除の判定で基本手当が所得に含まれない点を公式情報で整理しました。" },
      { name: "失業保険をもらった年の確定申告", href: "/knowledge/unemployment-insurance-tax-return/", desc: "失業保険（基本手当）は非課税で申告書には書きません。年の途中で退職し年末調整を受けていない方の還付申告、退職時期別の申告要否、令和8年分の計算例、必要書類、住民税・国保への影響を整理しています。" },
      { name: "失業保険の必要書類", href: "/knowledge/unemployment-insurance-documents/", desc: "失業保険の手続きでハローワークに持参する書類を、厚生労働省と7か所の労働局・ハローワークの案内を比べて整理しました。写真を省略する条件、離職票がない場合の仮手続き、認定日の持ち物も解説しています。" },
      { name: "面接の交通費", href: "/knowledge/interview-transportation-cost/", desc: "面接交通費の支給義務の有無と、ハローワークの紹介で遠方の面接を受ける際の広域求職活動費の要件・申請期限を条文で整理し、東京から名古屋・大阪の支給額を試算しました。税金の扱いも確認しています。" },
      { name: "失業保険受給中のアルバイト", href: "/knowledge/unemployment-insurance-part-time/", desc: "1日4時間以上は就労、4時間未満は収入に応じた減額、週20時間以上は就職となる基準と、雇用保険法19条にもとづく減額の試算表を掲載しています。" },
      { name: "失業保険の受給期間延長", href: "/knowledge/unemployment-insurance-extension/", desc: "病気・出産育児・介護・定年・起業による受給期間延長を、雇用保険法20条と労働局の案内で比較し、申請期限・必要書類・満了日の計算例を掲載しています。" },
      { name: "健康保険の任意継続vs国保", href: "/knowledge/health-insurance/", desc: "退職後の任意継続（2年・20日期限）と国保の比較です。" },
      { name: "試用期間中の社会保険", href: "/knowledge/probation-social-insurance/", desc: "試用期間中でも健康保険・厚生年金は入社日から加入し、雇用保険は週20時間以上・31日以上の見込みで加入します。退職日・入社日の6パターンについて、国保・国民年金・任意継続の届出期限と保険料がかかる月を早見表にしました。" },
      { name: "保険証・資格確認書の返却と郵送", href: "/knowledge/health-insurance-card-return/", desc: "退職時の保険証・資格確認書の返却義務と期限を健康保険法施行規則第51条で確認し、郵送する場合の方法別の送料・追跡・補償を比較します。" },
      { name: "ITS健保（関東ITソフトウェア健康保険組合）とは", href: "/knowledge/its-kenpo/", desc: "令和8年度の保険料率を協会けんぽ東京支部と比べ、加入基準・付加給付・任意継続の保険料の違いを公式情報で整理しました。" },
      { name: "住民税と転職", href: "/knowledge/residence-tax/", desc: "前年所得課税の仕組みと退職時期で変わる徴収方法です。" },
      { name: "退職金の源泉徴収票", href: "/knowledge/retirement-allowance-withholding-slip/", desc: "退職所得の源泉徴収票・特別徴収票の交付期限（退職後1か月以内）、欄ごとの見方、申告書を出さない場合の20.42％源泉徴収と確定申告、届かないときの手続を国税庁資料で整理しました。" },
      { name: "特定退職金共済とは", href: "/knowledge/tokutei-taishokukin-kyosai/", desc: "月1万円を納付した場合の給付額を東京・名古屋の商工会議所と中退共で比較し、転職時の通算と税金の扱いを整理しました。" },
      { name: "源泉徴収票は退職後いつ届くか", href: "/knowledge/withholding-slip-after-resignation/", desc: "年の途中で退職したときの給与所得の源泉徴収票は退職の日以後1か月以内に交付されます（所得税法226条1項）。退職月別の期限と、転職先の年末調整・確定申告の要否を早見表にしました。" },
      { name: "収入と所得の違い", href: "/knowledge/income-vs-shotoku/", desc: "国税庁の用語で収入・所得・課税所得を区別し、給与収入300万〜1,000万円の給与所得を令和8年分の規定で当サイトが計算した早見表を掲載しています。" },
      { name: "通勤手当の非課税限度額と社会保険料", href: "/knowledge/commuting-allowance/", desc: "所得税の非課税限度額、社会保険料・割増賃金での扱い、在宅勤務時の取り扱いを公的資料で整理しました。" },
      { name: "副業の確定申告", href: "/knowledge/side-job-tax/", desc: "20万円ルールの正しい意味・所得区分・住民税申告を解説します。" },
      { name: "副業のメリット・デメリット", href: "/knowledge/side-job-pros-cons/", desc: "厚労省ガイドラインのメリットと留意点、就業構造基本調査から職業別の副業者割合を当サイトで集計し、労働時間の通算と保険の扱いを整理しました。" },
    ],
  },
  {
    category: "IT用語・業界の基礎",
    intro: "求人票や面接で使われるIT用語・業界用語を、公的資料・公式情報にもとづいて解説します。",
    items: [
      { name: "DXとは", href: "/knowledge/dx/", desc: "経産省の定義、IPA調査の取組率と人材不足、DX認定事業者の集計を整理します。" },
      { name: "RPAとは", href: "/knowledge/rpa/", desc: "総務省の定義、主要3ツールの公式情報、自治体の導入状況を整理します。" },
      { name: "iPaaSとは", href: "/knowledge/ipaas/", desc: "ETL・RPA・ESBとの違いと主要10製品の無料範囲・最安プランを公式情報で比較し、連携処理を自作した結果も掲載しています。" },
      { name: "AI-OCRとは", href: "/knowledge/ai-ocr/", desc: "AI-OCRの定義と従来のOCRとの違い、仕組みを整理し、総務省調査の集計による自治体の導入率と主要クラウド3社の料金を掲載します。" },
      { name: "IoTとは", href: "/knowledge/iot/", desc: "法律上の定義と、情報通信白書の分野別デバイス数を構成比で整理します。" },
      { name: "ICTとIoTの違い", href: "/knowledge/ict-vs-iot/", desc: "法律の条文での関係と、倉庫の温度管理での見分け方、情報通信白書5年分の用語の集計を掲載しています。" },
      { name: "PMOとは", href: "/knowledge/pmo/", desc: "PMBOKの定義、PMとの違い、IPA試験とPMPの要件を比較します。" },
      { name: "SIerとは", href: "/knowledge/sier/", desc: "受託開発の規模、元請・下請の構成、職種別の賃金を統計で整理します。" },
      { name: "Pythonとは", href: "/knowledge/python/", desc: "公式の定義と特徴、3.9〜3.15の初回リリース日とサポート期限を一覧にします。" },
      { name: "R言語とは", href: "/knowledge/r-language/", desc: "同じデータをRとPythonで分析した結果と、つまずきやすい5つの違い、選び方を整理しています。" },
      { name: "Javaとは", href: "/knowledge/java/", desc: "言語仕様にもとづく特徴、JVMの仕組み、JDK 25〜27の変更点の集計、LTSのサポート期限と選び方を整理します。" },
      { name: "Swiftとは", href: "/knowledge/swift/", desc: "公式の定義、対応プラットフォーム、5.7〜6.4のリリース履歴を整理します。" },
      { name: "Kotlinとは", href: "/knowledge/kotlin/", desc: "Javaとの違い、コンパイラが誤りを見つける実行例、2.0〜2.5の公開日とサポート期限を整理しています。" },
      { name: "アジャイル開発とは", href: "/knowledge/agile/", desc: "アジャイル宣言の4つの価値、スクラムの時間枠、IPAモデル契約の考え方を整理します。" },
      { name: "スクラムマスターとは", href: "/knowledge/scrum-master/", desc: "スクラムガイドにもとづく役割、プロダクトオーナー・PMとの違い、会議時間の試算、認定資格の費用と条件を整理します。" },
      { name: "OSSとは", href: "/knowledge/oss/", desc: "OSIのオープンソースの定義10項目と、ライセンス一覧126件の分類を整理します。" },
      { name: "ソースコードの著作権", href: "/knowledge/source-code-copyright/", desc: "業務・個人開発・受託開発で異なる著作権の帰属を著作権法で整理し、IPAモデル契約の3つの案と転職時の持ち出しの注意点をまとめました。" },
      { name: "Society 5.0とは", href: "/knowledge/society5/", desc: "内閣府の定義、第5期〜第7期基本計画での位置づけと研究開発投資の目標・実績を整理します。" },
      { name: "サイバーフィジカルシステム（CPS）とは", href: "/knowledge/cyber-physical-system/", desc: "NIST・内閣府・経産省・JEITA・総務省のCPSの定義を比較し、IoTとの違いと、JEITAの分野別市場推計を伸び率順に整理しています。" },
      { name: "デジタルツインとは", href: "/knowledge/digital-twin/", desc: "シミュレーションやメタバースとの違い、国内の活用例を公的資料で整理し、同期の有無でずれがどう変わるかをPythonで確かめた結果を掲載しています。" },
      { name: "ITコンサルタントとは", href: "/knowledge/it-consultant/", desc: "IPAの人材像と役割、ITストラテジスト試験の合格率の推移、職種別の賃金を整理します。" },
      { name: "AIコンサルタントとは", href: "/knowledge/ai-consultant/", desc: "企業8社の公式の募集要項を集計し、AIコンサルタントの仕事内容・必須要件・歓迎される資格・想定年収と、エンジニアからの目指し方を整理します。" },
      { name: "DXコンサルタントとは", href: "/knowledge/dx-consultant/", desc: "企業10社の公式の募集要項から、DXコンサルタントの業務・必須要件・想定年収を集計し、IPAの役割定義と比較しています。" },
      { name: "コンサルのBIG4", href: "/knowledge/consulting-big4/", desc: "コンサルのBIG4（デロイト トーマツ・PwC・KPMG・EY）の国内コンサル法人を、公式サイトで確認した設立・人員数・拠点・監査法人との関係・エンジニア向け募集職種で比較しています。" },
      { name: "外資系コンサルとは", href: "/knowledge/gaishi-consulting/", desc: "戦略系・総合系・IT系という一般的な分け方を整理し、BCG・アクセンチュア・日本IBMなど主要6社の日本法人の設立・人員・拠点を各社公式サイトで確認して比較しています。" },
      { name: "シンクタンクとコンサルの違い", href: "/knowledge/think-tank-vs-consulting/", desc: "発注者・成果物・収益源の違いを日本標準産業分類とNIRAの調査で整理し、野村総合研究所・三菱総合研究所の有価証券報告書からセグメント別の売上構成比を集計しています。" },
      { name: "ケース面接・フェルミ推定とは", href: "/knowledge/case-interview/", desc: "コンサル11社の公式採用ページでケース面接の記載を比較し、国勢調査・消費動向調査を使ったフェルミ推定の計算例を掲載しています。" },
      { name: "SREとは", href: "/knowledge/sre/", desc: "Googleの定義、SLI・SLO・SLAの違い、可用性目標ごとの許容停止時間を整理します。" },
      { name: "CREとは", href: "/knowledge/cre/", desc: "GoogleがSREの原則を顧客に適用したCREの定義、SREとの違い、SLOを顧客と共有する考え方、依存先が増えたときの許容停止時間を解説します。" },
      { name: "DevOpsとは", href: "/knowledge/devops/", desc: "AWSの定義、DORAの5つの指標、SREとの関係を整理します。" },
      { name: "Dockerとは", href: "/knowledge/docker/", desc: "コンテナ・イメージ・Dockerfileの関係、仮想マシンとの違い、会社でDocker Desktopを使う際の有料条件を公式資料で整理します。" },
      { name: "Kubernetesとは", href: "/knowledge/kubernetes/", desc: "Dockerとの違いと構成要素、版ごとのサポート期限、AWS・Azureでの期限と更新を先延ばしにした場合の費用を整理します。" },
      { name: "マイクロサービスとは", href: "/knowledge/microservices/", desc: "モノリスとの違い、メリットと課題を公式資料で整理し、関数呼び出しとHTTP通信の時間を当サイトで実測しました。" },
      { name: "JavaとJavaScriptの違い", href: "/knowledge/java-javascript/", desc: "言語仕様にもとづく型と実行の違い、Javaのサポート期限、ECMAScriptの版、利用率を比較します。" },
      { name: "JavaScriptでできること", href: "/knowledge/javascript-uses/", desc: "同じコードをブラウザとNode.jsで動かして機能の違いを確認し、分野別の用途と学ぶ順番を整理しています。" },
      { name: "jQueryでできること", href: "/knowledge/jquery-uses/", desc: "同じ処理をjQueryとJavaScriptだけで実行して結果を比べ、最新版の変更点と学ぶ必要性を整理しています。" },
      { name: "求人票の見方", href: "/knowledge/job-posting/", desc: "法令で決まった明示事項11項目、2024年4月の追加項目、労働条件通知書との違いを整理します。" },
      { name: "求人の募集背景とは", href: "/knowledge/recruitment-background/", desc: "欠員補充・増員などの募集背景を、マイナビ中途採用状況調査2026年版の採用理由（全体とIT・通信）と雇用動向調査・労働経済動向調査で当サイトが整理し、面接での確かめ方を掲載しています。" },
      { name: "完全週休2日制と週休2日制の違い", href: "/knowledge/shukyu-futsuka/", desc: "令和7年就労条件総合調査で週休制の形態別の企業割合と年間休日を情報通信業と産業計で比べ、休日の取り方ごとの年間休日を2026年・2027年の暦で当サイトが計算しています。" },
      { name: "保障給とは", href: "/knowledge/hoshokyu/", desc: "出来高払制の保障給を定めた労働基準法27条と厚生労働省の示す6割の目安、最低賃金との関係を整理し、令和8年度の最低賃金で歩合給の下限額を当サイトが計算しています。" },
      { name: "応募資格を満たしていないときの応募", href: "/knowledge/application-requirements/", desc: "マイナビ中途採用状況調査2026年版から、要件に満たなくても採用した企業の割合を要件別に当サイトで整理し、年齢制限の例外を法令で確認しました。" },
      { name: "研修の種類", href: "/knowledge/training-types/", desc: "OJT・OFF-JT・自己啓発の違いと内容18項目の実施率、情報通信業の受講状況を厚生労働省の令和7年度調査で整理しました。" },
      { name: "フロントエンドとバックエンドの違い", href: "/knowledge/frontend-backend/", desc: "役割と技術の違い、開発者調査の職種構成とWebフレームワークの利用率を比較します。" },
      { name: "SPAとは", href: "/knowledge/spa/", desc: "シングルページアプリケーションの仕組みを動くコードと通信の記録で確認し、SSR・SSGとの違いを整理します。" },
      { name: "Reactとは", href: "/knowledge/react/", desc: "コンポーネント・JSX・stateの仕組みを実行例で示し、フレームワークとの違い、バージョンの公開日、利用率、脆弱性と対応版を整理しています。" },
      { name: "フレームワークとは", href: "/knowledge/framework/", desc: "ライブラリとの違いをPythonの実行例で示し、Laravel・Django・Railsなど6種のサポート期限と、開発者調査の利用率を整理しています。" },
      { name: "MVCモデルとは", href: "/knowledge/mvc-model/", desc: "3つの役割に分けた小さなWebアプリの実行結果と、RailsやDjangoでの呼び方の違いを整理しています。" },
      { name: "ライブラリとは", href: "/knowledge/library/", desc: "自作の処理との違いを実行例で示し、React・Express・pandasなど8種類を入れたときの依存関係の数を実測しています。" },
      { name: "社内SEとは", href: "/knowledge/shanai-se/", desc: "IT人材の所属の日米比較、内製化の状況、IT部門の人員見通しを調査で整理します。" },
      { name: "ブロックチェーンの仕組み", href: "/knowledge/blockchain/", desc: "NISTの定義、ビットコインとイーサリアムの数値、日本の暗号資産の定義を整理します。" },
      { name: "NFTとは", href: "/knowledge/nft/", desc: "国税庁の定義と技術標準から暗号資産との違いを整理し、4つのNFTの記録内容の読み取り結果、著作権と税金の扱いをご説明します。" },
      { name: "TypeScriptとJavaScriptの違い", href: "/knowledge/typescript-javascript/", desc: "型の検査と実行のしかたの違い、5.6〜7.1のリリース履歴、Node.jsの型除去への対応を整理します。" },
      { name: "SE（システムエンジニア）の仕事内容", href: "/knowledge/se/", desc: "職業分類での定義、工程ごとの作業と工数の比率、職種別の賃金を公的資料で整理します。" },
      { name: "上流工程とは", href: "/knowledge/upstream/", desc: "共通フレーム2013の範囲、工程別の工数と工期の比率、要件定義の責任の考え方を整理します。" },
      { name: "アーキテクチャの意味とは", href: "/knowledge/architecture-meaning/", desc: "ISO/IEC/IEEE 42010の定義と、ソフトウェア・システム・CPU・エンタープライズの4つの使い方の違いを公式資料で整理し、法令での使われ方をe-Govで集計しています。" },
      { name: "コーディング規約とは", href: "/knowledge/coding-conventions/", desc: "PEP 8・Google・PSR-12など9規約のインデント・行長・命名を原文で比較し、BlackとRuffの実行結果とESCRの導入手順を掲載しています。" },
      { name: "単体テストと結合テストの違い", href: "/knowledge/unit-vs-integration-test/", desc: "JSTQBの5つのテストレベルと現場での呼び方の対応、単体テストが合格しても結合テストで失敗する例の実行結果を掲載しています。" },
      { name: "ホワイトボックステストとブラックボックステストの違い", href: "/knowledge/whitebox-blackbox-testing/", desc: "網羅率100％でも誤りを見逃す実行例と、7種類の誤りを見つけた数の比較を掲載しています。" },
      { name: "QAとQCの違い", href: "/knowledge/qa-vs-qc/", desc: "JSTQBの定義による比較表と、開発の12の業務の分類、検査の強化と予防の効果の計算例を掲載しています。" },
      { name: "技術的負債とは", href: "/knowledge/technical-debt/", desc: "言葉の由来とFowlerの4象限、開発者調査の結果を一次資料で整理し、当サイトで循環的複雑度を測定した結果を掲載しています。" },
      { name: "マイグレーションとは", href: "/knowledge/system-migration/", desc: "移行の5つの方式と、件数が一致しても誤りが残る例、文字コードの変換で失敗する文字を掲載しています。" },
      { name: "オブジェクト指向とは", href: "/knowledge/object-oriented/", desc: "同じ給与計算を手続き型とオブジェクト指向で書いた実行結果と、6言語の継承の扱いを公式資料で比較しています。" },
      { name: "COBOLの将来性", href: "/knowledge/cobol-future/", desc: "IPAの開発データに占める割合と、老朽化したシステムが残る企業の割合をもとに、需要と経験者のキャリアを整理しています。" },
      { name: "Webサイトの作り方", href: "/knowledge/website-howto/", desc: "公開までの5ステップと、無料ホスティング4社の制限・商用利用の可否を比較します。" },
      { name: "ITエンジニアの種類一覧", href: "/knowledge/it-engineer-types/", desc: "職業分類の11職種の仕事内容、職種別の賃金、対応するIPA試験を整理します。" },
      { name: "業種と職種の違い", href: "/knowledge/industry-vs-occupation/", desc: "公的な産業分類・職業分類にもとづく違いと、IT業界の業種・IT職種の一覧、16業種の年収目安を整理します。" },
      { name: "インフラエンジニアの仕事内容", href: "/knowledge/infra-engineer/", desc: "構築と運用の違い、ネットワークスペシャリスト試験の応募者の推移と業務別の内訳を整理します。" },
      { name: "Perlとは", href: "/knowledge/perl/", desc: "公式の定義と特徴、主なリリースとサポート期限、当サイトで動かしたサンプルを掲載します。" },
      { name: "スクリプト言語とは", href: "/knowledge/script-language/", desc: "JavaScriptの公式仕様の定義と、5つの言語で同じ計算を実行した時間の比較を掲載しています。" },
      { name: "C言語とは", href: "/knowledge/c-language/", desc: "成り立ち、規格の版（C89〜C23）、コンパイラの既定の版の違いを整理します。" },
      { name: "C++の難易度", href: "/knowledge/cpp-difficulty/", desc: "警告なしで誤った値が出る例や188行のエラーなど、4つの実行例で難しさの理由と対策を説明しています。" },
      { name: "SQLの基礎", href: "/knowledge/sql-basics/", desc: "基本の4命令と集計を実行結果つきで解説し、データベースの利用率をまとめます。" },
      { name: "SQLインジェクションとは", href: "/knowledge/sql-injection/", desc: "脆弱な書き方と安全な書き方の実行結果を比べ、IPAの対策と、届出統計・CWE Top 25での位置づけを整理します。" },
      { name: "MySQLとSQLの違い", href: "/knowledge/mysql-vs-sql/", desc: "言語の規格であるSQLと製品であるMySQLの違い、MySQLの書き方と標準SQLの差を公式マニュアルで比較し、SQLiteでの実行結果を掲載しました。" },
      { name: "SQL Serverとは", href: "/knowledge/sql-server/", desc: "SQL・MySQLとの違い、無料版と有料版の上限、2016〜2025の5バージョンのサポート終了日を公式資料で整理しています。" },
      { name: "Macアプリ開発の始め方", href: "/knowledge/mac-app-dev/", desc: "Xcodeの動作要件、SwiftUI・AppKit・Mac Catalystの違い、3つの配布方法を整理します。" },
      { name: "iPhoneアプリの作り方", href: "/knowledge/iphone-app/", desc: "公開までの5ステップ、無料でできる範囲、TestFlightの上限と2026年の提出要件を整理します。" },
      { name: "PHPの基礎", href: "/knowledge/php-basics/", desc: "基本の書き方5つとstrict_types、8.2〜8.6のサポート期限とWebサイトでの利用割合を整理します。" },
      { name: "XAMPPとは", href: "/knowledge/xampp/", desc: "同梱のApache・MariaDB・PHPなどの版と、それぞれのサポート期限を当サイトが照合し、代替ツールとの違いを整理しています。" },
      { name: "Laravelとは", href: "/knowledge/laravel/", desc: "公式の定義と処理の流れ、10〜13のサポート期限と対応PHP、当サイト集計のリリース数・脆弱性の修正状況を整理します。" },
      { name: "Unreal Engineとは", href: "/knowledge/unreal-engine/", desc: "公式の定義と使用言語（C++・Blueprint）、5.9からのライセンス条件、5.0〜5.9のリリース日一覧とロイヤリティの試算を当サイトで整理しました。" },
      { name: "GitHub入門", href: "/knowledge/github-intro/", desc: "GitとGitHubの違い、最初のコミットの実行例、pushの認証、Freeプランの無料枠を整理します。" },
      { name: "データサイエンティストとは", href: "/knowledge/data-scientist/", desc: "協会の定義とスキル845項目、デジタルスキル標準のロール、人材不足の日米独比較を整理します。" },
      { name: "データエンジニアのキャリアパス", href: "/knowledge/data-engineer/", desc: "デジタルスキル標準ver.2.0のロール定義と前後のロール、協会のスキル180項目、関連資格の受験料と試験時間を整理します。" },
      { name: "Webアプリの開発言語", href: "/knowledge/webapp-languages/", desc: "サーバー側7言語の利用率・公式の最新版・主なフレームワークを1つの表で比較します。" },
      { name: "Webアプリの仕組み", href: "/knowledge/web-app-mechanism/", desc: "36行のメモアプリを作り、ログイン・保存・再起動で通信がどう変わるかを確認しています。" },
      { name: "プロジェクトマネージャーとは", href: "/knowledge/project-manager/", desc: "職業分類の定義とIPAの業務と役割、PL・SE・PMOとの違い、PM試験とPMP資格者数の推移を整理します。" },
      { name: "フィンテックとは", href: "/knowledge/fintech/", desc: "FSBの定義、分野別の根拠となる法律、金融庁の登録業者数（当サイト集計）を整理します。" },
      { name: "プログラミング言語の人気ランキング", href: "/knowledge/popular-languages/", desc: "3つの公開ランキングの順位を横断比較し、上位10位に入った回数を集計します。" },
      { name: "AIエンジニアとは", href: "/knowledge/ai-engineer/", desc: "職業分類での位置づけ、AI事業者ガイドラインの3主体、G検定・E資格の受験者の推移を整理します。" },
      { name: "プログラマーとは", href: "/knowledge/programmer/", desc: "2つの公的な職業分類での定義、SEとの境目、企業規模別の賃金と基本情報技術者試験の推移を整理します。" },
      { name: "プログラマーの就職先", href: "/knowledge/programmer-employers/", desc: "国勢調査2020でプログラマー（ソフトウェア作成者）が勤める産業を当サイトで集計し、情報通信業が約75％、製造業が約12％であることと、企業規模・経験年数別の賃金差を整理しています。" },
      { name: "ビッグデータとは", href: "/knowledge/big-data/", desc: "NISTの定義と4つのV、情報通信白書の4分類、企業のIoT・AI導入率と処理時間の実測を整理します。" },
      { name: "テキストマイニングの無料ツール比較", href: "/knowledge/text-mining/", desc: "AIテキストマイニング・KH Coder・Pythonライブラリの無料の範囲とライセンスを公式情報で比べ、法律の条文で分割結果と処理時間を実測しました。" },
      { name: "自然言語処理とは", href: "/knowledge/natural-language-processing/", desc: "日本語を単語に分けた結果と、当サイトの記事タイトル638件を自動で分類した結果を掲載しています。" },
      { name: "DWH（データウェアハウス）とは", href: "/knowledge/data-warehouse/", desc: "データベース・データレイク・データマートとの違いを整理し、列指向で読み取り量が減る理由を100万行のデータで実測します。" },
      { name: "クラウドエンジニアとは", href: "/knowledge/cloud-engineer/", desc: "NISTのクラウドの定義、責任共有モデルとIaC、企業のクラウド利用率、3社の認定資格数を整理します。" },
      { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/", desc: "主要3社の責任共有モデル、設定ミスの典型例、ISMAPなどの公的な基準を整理し、企業のクラウド利用状況を当サイトで集計しました。" },
      { name: "プロダクトマネージャーとは", href: "/knowledge/product-manager/", desc: "IPAデジタルスキル標準の定義、プロダクトオーナー・PMとの違い、必要スキルの集計を整理します。" },
      { name: "UNIXの歴史", href: "/knowledge/unix-history/", desc: "開発者の論文にもとづく年表、BSD・Linuxの系譜、UNIX認証製品の集計とmacOSでの確認結果を整理します。" },
      { name: "Linuxとは", href: "/knowledge/linux/", desc: "カーネルとディストリビューションの違い、最新版とサポート期限の一覧、開発者の利用率を公式情報で整理します。" },
      { name: "LinuxとWindowsの違い", href: "/knowledge/linux-windows-difference/", desc: "費用・サポート期限・要件の比較表と、ファイル名や改行の違いで起こる失敗の実行例を掲載しています。" },
      { name: "Active Directoryとは", href: "/knowledge/active-directory/", desc: "AD DSの構造、ドメインコントローラーとKerberos、グループポリシー、Entra IDとの違い、Windows Server各版のサポート残り日数を解説します。" },
      { name: "プログラミングの無料学習サイト9選", href: "/knowledge/free-learning-sites/", desc: "9サービスの無料で使える範囲と有料プランの税込価格を公式ページで確認し、年間費用を比較します。" },
      { name: "Webディレクターとは", href: "/knowledge/web-director/", desc: "職業分類での位置づけと仕事内容、Webプロデューサー・デザイナーとの違い、Web関連職業名の分類を整理します。" },
      { name: "データアナリストとは", href: "/knowledge/data-analyst/", desc: "公的資料での扱い、欧州ESCOのスキル照合、データサイエンティストとの違いを整理します。" },
      { name: "データマイニングとは", href: "/knowledge/data-mining/", desc: "約54万行の購買データを使い、一緒に買われる商品と顧客の分類を実際に調べた結果を掲載しています。" },
      { name: "フルスタックエンジニアとは", href: "/knowledge/fullstack-engineer/", desc: "公的分類での扱い、開発者調査の割合の推移、使う技術と担う業務の集計を整理します。" },
      { name: "Webエンジニアとは", href: "/knowledge/web-engineer/", desc: "職業分類での位置、IPAのロール、扱うWeb標準13件の一覧とHTTP通信の確認結果を整理します。" },
      { name: "カスタマーエンジニアとは", href: "/knowledge/customer-engineer/", desc: "職業分類での位置と例示28職業の内訳、ITSSカスタマサービスの3専門分野とスキル項目、賃金の参考値を整理します。" },
      { name: "セールスエンジニアとは", href: "/knowledge/sales-engineer/", desc: "日本と欧米の職業分類での位置、ESCO・O*NETの職務の照合、関連職種の賃金を整理します。" },
      { name: "ITアーキテクトのキャリアパス", href: "/knowledge/it-architect/", desc: "ITスキル標準のレベル4〜7の達成度指標と対応する試験、システムアーキテクト試験の合格率の推移を公的資料で整理します。" },
      { name: "SEのコミュニケーション能力", href: "/knowledge/se-communication/", desc: "ITスキル標準・デジタルスキル標準・試験シラバス13区分・職業能力評価基準・O*NETでの定義と記載数を対照表で整理します。" },
      { name: "組み込みエンジニアの仕事内容", href: "/knowledge/embedded-engineer/", desc: "職業分類の定義、開発工程、ESCOのスキル照合とES試験応募者の業務別内訳を整理します。" },
      { name: "ADASとは", href: "/knowledge/adas/", desc: "SAE J3016と国交省の資料で自動運転レベルとの違いと義務化の時期を整理し、国交省調査から新車装着率の推移を計算しています。" },
      { name: "アセンブラとは", href: "/knowledge/assembler/", desc: "アセンブリ言語・アセンブラ・機械語の関係とx86-64・AArch64・RISC-Vの比較、CのコードをApple Siliconで変換した実行結果と、IPA試験での扱いの変化を整理しています。" },
      { name: "プラントエンジニアとは", href: "/knowledge/plant-engineer/", desc: "職業分類での位置と仕事の段階、欧州ESCOのスキル照合、技術士の関連科目の合格者数を整理します。" },
      { name: "データベースエンジニアとは", href: "/knowledge/database-engineer/", desc: "国際標準職業分類の定義、設計から運用までの工程、DBAとの違い、ESCOのスキル照合を整理します。" },
      { name: "Webデザイナーとは", href: "/knowledge/web-designer/", desc: "職業分類での定義と仕事の工程、なるための道筋（学校・公的職業訓練・技能検定）、検定の等級別合格率を整理します。" },
      { name: "ロジカルシンキングとは", href: "/knowledge/logical-thinking/", desc: "社会人基礎力・デジタルスキル標準・試験シラバス・DS協会での扱いを横断集計し、エンジニア業務での使い方を整理します。" },
      { name: "プログラミングと論理的思考", href: "/knowledge/programming-logical-thinking/", desc: "文科省の「プログラミング的思考」の定義と基本情報技術者試験 科目Bの公開問題20問の構成を当サイトで集計し、実行結果を掲載しました。" },
      { name: "エンジニアの情報収集サイト", href: "/knowledge/info-sources/", desc: "公的機関・標準化団体・公式発表のRSS・APIの有無と直近30日の更新件数を当サイトで取得して比較します。" },
      { name: "PhotoshopとWebデザイン", href: "/knowledge/photoshop-web/", desc: "工程での役割とFigmaとの違い、Adobe公式の税込料金、画像4形式のファイルサイズの実測を整理します。" },
      { name: "SE用語集", href: "/knowledge/se-glossary/", desc: "工程・契約・文書・品質・運用・体制の48語を、共通フレーム2013・試験シラバス・民法で整理し、シラバスへの収録状況を集計します。" },
      { name: "C#の将来性", href: "/knowledge/csharp/", desc: ".NET各版のリリース日とサポート期間（当サイト集計）、C#のバージョンと標準規格、公開調査の推移を整理します。" },
      { name: "C言語とC#の違い", href: "/knowledge/c-vs-csharp/", desc: "メモリ管理・配列・型・文字列の動作の比較と、範囲外アクセスを警告なしでコンパイルできた例を掲載しています。" },
      { name: ".NET Frameworkとは", href: "/knowledge/dotnet-framework/", desc: ".NET Frameworkの役割、削除の可否、.NETとの違いを解説し、各バージョンのサポート期限と残り日数を公式資料から一覧にします。" },
      { name: "モバイル決済の仕組み", href: "/knowledge/mobile-payment/", desc: "FeliCa・EMVコンタクトレス・QRコード決済（CPM・MPM）・トークン化の違いを規格と法令で整理し、決済手段別の推移を掲載します。" },
      { name: "AI駆動開発とは", href: "/knowledge/ai-driven-development/", desc: "開発者調査とIPA調査の利用状況、工程別の使われ方、主なツールの公式料金、品質・セキュリティ・著作権の注意点を整理します。" },
      { name: "ITプロジェクトマネジメントとは", href: "/knowledge/project-management/", desc: "PMBOK第6〜8版の構成の対応、IPAシラバス42項目、JUAS調査の規模別の品質・予算・工期の遵守状況を整理します。" },
      { name: "SIerの分類", href: "/knowledge/sier-types/", desc: "メーカー系・ユーザー系・独立系の分類基準と、主要16社の親会社・議決権割合、2023年以降の上場廃止を有価証券報告書で整理します。" },
      { name: "OSI参照モデル", href: "/knowledge/osi-model/", desc: "7層の役割をITU-T X.200の原文で整理し、TCP/IPの4層（RFC 1122）との対応と、curl -v の出力を層ごとに読む方法を掲載します。" },
      { name: "ISPとは", href: "/knowledge/isp/", desc: "ISPの意味と回線事業者・光コラボとの違い、IPアドレス・接続認証・DNSの役割を電気通信事業法とJPNICの資料で整理し、FTTH契約4,167万の内訳を総務省データで掲載します。" },
      { name: "URLとURIの違い", href: "/knowledge/url-uri-difference/", desc: "RFC 3986の原文でURI・URL・URNの関係を整理し、IANAのスキーム登録数（当サイト集計）と、PythonとNode.jsで同じ文字列を解析・正規化した結果の比較を掲載します。" },
      { name: "Chromeデベロッパーツールの使い方", href: "/knowledge/chrome-devtools/", desc: "開き方と主要11パネルの役割を公式文書で整理し、ショートカット97件の集計とDevTools Protocolでの計測結果を掲載しています。" },
      { name: "Pythonのオブジェクト指向", href: "/knowledge/python-oop/", desc: "クラス・継承とsuper()・@property・名前マングリング・dataclass・ABC・Protocolを、公式資料と当サイトの実行結果（Python 3.9.6）でご説明します。" },
      { name: "Visual Basicとは", href: "/knowledge/visual-basic/", desc: "VB6・VB.NET・VBA・VBScriptの4系統の最新版とサポート状況を公式資料で整理し、.NET各版のSDKに含まれるVBの版を集計します。" },
      { name: "VBAとマクロの違い", href: "/knowledge/vba-macro-difference/", desc: "マクロの記録とVBAの使い分け、ファイル形式の注意点、Officeスクリプトとの違いをMicrosoftの公式資料で整理します。" },
      { name: "プロビジョニングとは", href: "/knowledge/provisioning/", desc: "NIST・SCIM（RFC 7644）・AWS・Microsoftなどの公式定義を対象別に比べ、IaC・構成管理・デプロイとの違いとIPAシラバスでの扱いを整理します。" },
      { name: "SaaS・PaaS・IaaSの違い", href: "/knowledge/saas-paas-iaas/", desc: "NISTの定義とMicrosoftの責任分担表をもとに利用者の管理範囲を比較し、サービス例と総務省調査の企業の利用率を掲載しています。" },
      { name: "クラウドと仮想化の違い", href: "/knowledge/cloud-vs-virtualization/", desc: "NISTの定義にある5つの特徴での見分け方と、10台のサーバーをまとめた場合の試算を掲載しています。" },
      { name: "OpenStackとは", href: "/knowledge/openstack/", desc: "主要コンポーネントの役割、AWS・Kubernetesとの違い、公開済み34リリースの保守状況、試すための最小構成を公式資料で整理しています。" },
      { name: "ミドルウェアとは", href: "/knowledge/middleware/", desc: "OS・アプリケーションとの違い、種類と代表的な製品、PostgreSQL・Tomcatなどのサポート期限を公式資料で整理しています。" },
      { name: "OSの機能とは", href: "/knowledge/os-functions/", desc: "タスク管理・記憶管理などの役割をIPAのシラバスに沿って整理し、同時実行の時間とメモリの割り当てを実測しています。" },
      { name: "nginxとApacheの違い", href: "/knowledge/nginx-apache-difference/", desc: "200件の接続を保ったときのプロセス数とメモリ、.htaccessの動作を実測し、用途別の選び方を整理しています。" },
      { name: "ネイティブアプリとは", href: "/knowledge/native-app/", desc: "Webアプリ・PWA・Flutter等との違いを、公式資料から作成した配布・費用・使える機能の比較表と開発者調査の集計でご説明します。" },
      { name: "Androidアプリの開発言語", href: "/knowledge/android-app-languages/", desc: "Kotlin・Java・C++・Dart・JavaScript・C#の違いを、Googleの公式の対応表と開発者調査で比較しています。" },
      { name: "VRとは", href: "/knowledge/vr/", desc: "日本バーチャルリアリティ学会と情報通信白書の原文でVRの意味とAR・MR・XRとの違いを整理し、主要4機種の公式仕様の比較と開発エンジニアとの関係をご説明します。" },
      { name: "メタバースとは", href: "/knowledge/metaverse/", desc: "総務省の研究会の定義（4つの要件）とVRとの違い、内閣府の類型、情報通信白書の市場予測からの当サイト計算、メタバースの原則の項目数を整理しています。" },
      { name: "ITILファンデーションの受験料と難易度", href: "/knowledge/itil-foundation/", desc: "会場・オンラインの受験料と2027年1月の価格改定、試験仕様（40問・60分・65％）を確認し、合格に必要な正答数とITサービスマネージャ試験との比較表を掲載します。" },
      { name: "ITILとは", href: "/knowledge/itil/", desc: "ITサービスマネジメントの枠組みITILの定義、v3からITIL 4・Version 5までの版の変遷、ISO/IEC 20000との違い、IPA試験資料での扱いの集計を整理しています。" },
      { name: "CompTIA Security+の難易度", href: "/knowledge/comptia-security-plus/", desc: "V7（SY0-701）とV8（SY0-801）の出題比率と終了日、再受験の条件、国家資格・CISSPとの違いを公式資料で比べました。" },
      { name: "クローリングとは", href: "/knowledge/crawling/", desc: "クローラーの仕組みとrobots.txtの規則をRFC 9309とGoogle公式で整理し、当サイトのrobots.txtをPythonで判定した結果と著作権法の条文を掲載します。" },
      { name: "ホワイトハッカーとは", href: "/knowledge/white-hacker/", desc: "公的資料での位置づけを法令検索で確かめ、勉強の進め方、公的教材の公式条件の比較、支援士試験の年齢別合格率（当サイト集計）、不正アクセス禁止法の条文を整理します。" },
      { name: "セキュリティ会社の一覧の見方", href: "/knowledge/security-companies/", desc: "IPAの情報セキュリティサービス基準適合サービスリスト（2026年12月18日更新）を区分別に当サイトで集計し、登録事業者249社の内訳を整理しました。" },
      { name: "セキュリティコンサルタントとは", href: "/knowledge/security-consultant/", desc: "仕事内容、必須の経験、評価される資格、想定年収を、7社の公式の募集要項の集計とIPAの資料をもとに整理します。" },
      { name: "CSIRTとは", href: "/knowledge/csirt/", desc: "JPCERT/CCの資料にもとづく役割と体制の5類型、SOC・PSIRTとの違い、国内665チームの加盟状況と必要なスキルを整理します。" },
      { name: "セキュリティインシデントとは", href: "/knowledge/security-incident/", desc: "種類別の件数と、発生時の3つの対応段階、個人情報の漏えい時の報告期限を公的資料で整理しています。" },
      { name: "CISOとは", href: "/knowledge/ciso/", desc: "最高情報セキュリティ責任者の役割とCIO・CSIRTとの違い、IPAの事例18社の設置・兼任の集計をまとめています。" },
      { name: "能動的サイバー防御とは", href: "/knowledge/active-cyber-defense/", desc: "2026年10月に施行された届出・報告の義務、対象の15分野258事業者、無害化措置、罰則を法令の条文と政府資料で整理しています。" },
      { name: "セキュリティチェックシートとは", href: "/knowledge/security-check-sheet/", desc: "取引先から届くチェックシートの典型的な質問項目と回答の進め方を、IPAの自社診断25項目とSCS評価制度の要求事項の集計で解説します。" },
      { name: "運用保守とは", href: "/knowledge/operation-maintenance/", desc: "運用と保守の違いを共通フレーム2013・IPA試験シラバスで比較し、保守の4タイプ、IT予算の配分、内製・外部委託の割合を公的資料でご説明します。" },
      { name: "AWSの障害の確認方法", href: "/knowledge/aws-outage/", desc: "AWS Health Dashboardの見方と、AWSが公開する事後報告18件のリージョン別・原因別の集計（当サイト）、EC2・S3のSLA、マルチAZの考え方を公式資料で整理します。" },
      { name: "MVP開発とは", href: "/knowledge/mvp-development/", desc: "デジタル庁・IPA・Eric Ries氏の定義を原文で確かめ、公的資料13件でのMVPの記載状況（当サイト集計）とPoC・プロトタイプとの違いをまとめます。" },
      { name: "システム監査とは", href: "/knowledge/system-audit/", desc: "経済産業省のシステム監査基準の定義と12の基準を原文で整理し、情報セキュリティ監査・J-SOX・ISMS審査との違い、監査企業台帳60者と試験17回分の推移（当サイト集計）を掲載します。" },
      { name: "APIとは", href: "/knowledge/api/", desc: "APIの意味と種類（OS・Web API、REST・GraphQL・gRPC）を、デジタル庁資料・Fielding論文・RFC 9110・OpenAPI 3.2.1で整理します。e-Gov法令API v2を実際に実行した結果も載せています。" },
      { name: "Cookieとキャッシュの違い", href: "/knowledge/cookie-cache/", desc: "保存される内容と消した場合の影響を、RFC 6265・RFC 9111と当サイトの応答ヘッダーの実例で比較します。" },
      { name: "LLM（大規模言語モデル）とは", href: "/knowledge/llm/", desc: "Transformer・GPT-3の原典論文とAI事業者ガイドラインからLLMの定義と仕組みを整理し、パラメータ数の推移と日本語のトークン数（当サイト実測）、主要モデルのコンテキスト長、AI法との関係を掲載します。" },
      { name: "ローカルLLMとは", href: "/knowledge/local-llm/", desc: "手元のPCや社内サーバーで動かすLLMについて、クラウドとの違い、主な実行ツールの対応OS、主なモデルのライセンス条件と必要メモリの計算表を掲載しています。" },
      { name: "生成AIとは", href: "/knowledge/generative-ai/", desc: "国のガイドラインの定義と従来のAIとの違いを示し、令和8年版情報通信白書から種類別・年齢別・目的別の利用率を整理します。" },
      { name: "Difyとは", href: "/knowledge/dify/", desc: "生成AIアプリの開発基盤Difyの機能、クラウド版3プランの上限、セルフホスト版の必要環境とライセンスの条件、更新頻度の集計を掲載します。" },
      { name: "OpenAI APIの料金", href: "/knowledge/openai-api-pricing/", desc: "主要モデルの単価表、日本語の実測トークン数による月額の試算、Batchとキャッシュの差、クレジットの期限と消費税を公式情報で整理しています。" },
      { name: "Soraの終了", href: "/knowledge/sora-discontinued/", desc: "OpenAIの動画生成AI「Sora」の終了日、データの書き出しと削除、停止したAPIのモデル、代替となる動画生成APIを公式情報で整理します。" },
      { name: "AIの種類", href: "/knowledge/ai-types/", desc: "能力・技術・機能・AI法の定義・EU AI法のリスク区分の5つの軸でAIの種類を整理し、総務省調査の企業の導入率（令和7年27.3％）を掲載します。" },
      { name: "アンサンブル学習とは", href: "/knowledge/ensemble-learning/", desc: "バギング・ブースティング・投票・スタッキングの違いを公式資料で整理し、scikit-learnで8手法の交差検証精度と学習時間を実測した結果を掲載しています。" },
      { name: "教師あり学習と教師なし学習の違い", href: "/knowledge/supervised-vs-unsupervised/", desc: "4種類の公開データで両方を試した結果、正解ラベルの件数と正解率の関係、使い分けの手順をまとめています。" },
      { name: "機械学習の入門", href: "/knowledge/machine-learning-basics/", desc: "Pythonで最初のモデルを作る手順と、前処理や評価の誤りで正解率がどう変わるかの実測結果を掲載しています。" },
      { name: "XAI（説明可能なAI）とは", href: "/knowledge/explainable-ai/", desc: "人工データの解約予測モデルで、データの混入の発見や、1件の予測の分解を試した結果を掲載しています。" },
      { name: "プログラミングで使う線形代数", href: "/knowledge/linear-algebra-programming/", desc: "分野別の必要度と、類似度・回転・最小二乗法の実行例、行列の積の速度の実測結果を掲載しています。" },
      { name: "プログラミングに数学は必要か", href: "/knowledge/programming-math/", desc: "Pythonの標準ライブラリ539ファイルで使われている計算の集計と、余り・切り上げ・誤差・探索の実行例を掲載しています。" },
      { name: "機械学習による異常検知とは", href: "/knowledge/anomaly-detection/", desc: "4つの手法を同じデータで比べ、見つけられる異常の違いと誤報の数、しきい値の決め方を説明しています。" },
      { name: "SVM（サポートベクターマシン）とは", href: "/knowledge/svm/", desc: "マージンの計算例、カーネル4種類の正解率、Cとgammaの影響、データ件数と学習時間の関係を、scikit-learnの実測結果で説明しています。" },
      { name: "パターン認識とは", href: "/knowledge/pattern-recognition/", desc: "手書き数字の判定を3つの方法で比べ、画像を1画素ずらしたときの正解率の低下と対策を掲載しています。" },
      { name: "AGIとは", href: "/knowledge/agi/", desc: "6つの定義を比べる相手と測る内容で整理し、5段階のレベル、ASIとの違い、到達度の測り方を説明しています。" },
      { name: "SESの待機期間中の給料", href: "/knowledge/ses-waiting-period/", desc: "休業手当の計算例（月給30万円・5〜20日の休業）と根拠になる法律、入社前に確認する項目をまとめています。" },
      { name: "ローコード開発とは", href: "/knowledge/low-code-development/", desc: "ノーコードとの違い、公式資料で確認した上限、500件を超えると集計がずれる計算例を掲載しています。" },
      { name: "ウォーターフォール開発とは", href: "/knowledge/waterfall-model/", desc: "IPAの分析データによる工程別の期間と工数の比率、1970年の論文の提案、アジャイルとの違いを説明しています。" },
      { name: "構造化マークアップとは", href: "/knowledge/structured-data-markup/", desc: "JSON-LDの書き方、書き間違い5種類の検証結果、当サイト923ページの集計、FAQ表示の終了を説明しています。" },
      { name: "多層パーセプトロンとは", href: "/knowledge/multilayer-perceptron/", desc: "隠れ層と活性化関数の役割、学習の流れを公式資料で整理し、手書き数字1,797枚で8種類の構成の正解率を実測した結果を掲載しています。" },
      { name: "CNNとは", href: "/knowledge/cnn/", desc: "畳み込みとプーリングの計算例、パラメータ数の求め方と、手書き数字1,797枚で多層パーセプトロンと正解率を比べた実測結果を掲載しています。" },
      { name: "エッジAIとは", href: "/knowledge/edge-ai/", desc: "クラウドAIとの違い、映像と判定結果の通信量の計算、モデルを8ビットに変換したときの大きさ・正解率・時間の実測結果を掲載しています。" },
      { name: "深層強化学習とは", href: "/knowledge/deep-reinforcement-learning/", desc: "強化学習との違いとDQNの仕組みを整理し、棒を立て続ける課題で学習の安定性を比べた実測結果と、Q学習のPythonコードを掲載しています。" },
      { name: "マルチエージェント強化学習とは", href: "/knowledge/multi-agent-reinforcement-learning/", desc: "協調ゲームとじゃんけんを2体に学習させ、1体の場合との違いを実測結果で示しています。" },
      { name: "量子機械学習とは", href: "/knowledge/quantum-machine-learning/", desc: "量子カーネルのシミュレーションを5種類のデータで従来のSVMと比べ、測定回数などの課題を整理しています。" },
      { name: "AIのデメリット", href: "/knowledge/ai-disadvantages/", desc: "AIの9つのデメリットと対策を一覧表に整理し、公的調査5件をもとに個人・企業・自治体が懸念する点の順位を比較します。" },
      { name: "AIセキュリティとは", href: "/knowledge/ai-security/", desc: "AISI・総務省・NISTの資料で攻撃手法と対策を整理し、OWASP LLM Top 10との対応表とMITRE ATLASの集計を掲載しています。" },
      { name: "AIガバナンスとは", href: "/knowledge/ai-governance/", desc: "国の定義と14の行動目標、点検の9項目、AI関連ガイドライン21件の分類、2026年12月に公表された新制度の案を整理しています。" },
      { name: "プロンプトエンジニアリングとは", href: "/knowledge/prompt-engineering/", desc: "OpenAI・Anthropic・Googleの公式ガイドを同じ項目で比較し、共通する書き方と、現行モデルで見直しが必要な手法を整理します。" },
      { name: "RAGとは", href: "/knowledge/rag/", desc: "検索拡張生成の原論文の定義と、チャンク分割・埋め込み・ベクトル検索・リランクの仕組み、ファインチューニングとの違い、主要クラウド3社の説明（当サイト集計）、AI事業者ガイドラインの注意点を整理し、標準ライブラリだけのサンプルを掲載します。" },
      { name: "MCPとは", href: "/knowledge/mcp/", desc: "AIと外部ツールをつなぐ規格の仕組みと最新仕様の変更点、最小のMCPサーバーを当サイトで動かした結果をまとめています。" },
      { name: "チャットボットとは", href: "/knowledge/chatbot/", desc: "ルールベース型・検索型・生成AI型の違いを動くコードで比べ、ELIZAから自治体の導入件数、開発時の注意点までまとめました。" },
      { name: "ORACLE MASTERの難易度", href: "/knowledge/oracle-master/", desc: "Bronze〜Platinumの出題数・合格ライン・前提資格・受験料を日本オラクル公式で確認し、合格に必要な正答数と取得費用、データベーススペシャリスト試験との比較を当サイトで算出しています。" },
      { name: "PHPの資格一覧", href: "/knowledge/php-certification/", desc: "PHP8技術者認定試験の初級・準上級・上級の受験料と合格ライン、出題割合から求めた問題数の目安、徳丸試験との違いを公式情報で比較しています。" },
      { name: "PHPとJavaScriptの違い", href: "/knowledge/php-javascript/", desc: "文字の足し算や比較、配列のコピーなど9つの処理を両方の言語で実行し、結果の違いと学ぶ順番を整理しています。" },
      { name: "PHPとHTMLの違い", href: "/knowledge/php-html-difference/", desc: "役割と動く場所の比較、PHPのコードを.htmlのまま開いた場合の表示、安全な出力方法を実行結果で説明しています。" },
      { name: "RubyとPythonの比較", href: "/knowledge/ruby-python/", desc: "利用率・サポート期限・文法の違いを比較し、同じ処理を両方の言語で実行した結果を掲載しています。" },
      { name: "AWS資格一覧", href: "/knowledge/aws-certifications/", desc: "全13種類の受験料・試験時間・問題数の一覧、2026年末に廃止される試験、経験別の選び方と費用の試算をまとめます。" },
      { name: "Google Cloud 認定資格の一覧", href: "/knowledge/google-cloud-certifications/", desc: "全15種類の受験料・試験時間・有効期間・推奨経験を公式の試験ページで確認し、更新方法と経験別の選び方をまとめています。" },
      { name: "AI資格のおすすめ（目的別）", href: "/knowledge/ai-certifications/", desc: "G検定・生成AIパスポート・クラウド3社の認定など17試験の受験料、合格率、有効期限と、廃止・新設の状況を公式情報で比較しています。" },
      { name: "Python資格の難易度", href: "/knowledge/python-certification-difficulty/", desc: "6試験の合格率・受験料・1問あたりの時間の比較と、得点源になる章の集計、公式の例題の実行結果を掲載しています。" },
      { name: "情報処理技術者試験のレベル一覧", href: "/knowledge/ipa-exam-levels/", desc: "全13区分のレベル1〜4と令和7年度の合格率、ITスキル標準の7段階との関係、2027年度からの新制度での変更点をIPAの資料で整理しています。" },
      { name: "データサイエンティスト検定（DS検定）の難易度", href: "/knowledge/ds-kentei/", desc: "協会が公表した全13回の結果を集計し、合格率と合格ラインの推移、出題範囲、他の試験との比較をまとめています。" },
      { name: "院内SEとは", href: "/knowledge/hospital-se/", desc: "院内SEの役割を厚生労働省ガイドライン第7.0版で整理し、電子カルテ普及率の推移と未導入病院数（当サイト算出）、医療情報技師の認定者の勤務先構成比をまとめています。" },
      { name: "テクニカルサポートの年収", href: "/knowledge/technical-support/", desc: "賃金構造基本統計調査から算出した関連職種の年収目安（609.8万円・407.0万円）、職業分類でのテクニカルサポート・ITヘルプデスクの定義、有効求人倍率の推移を公的統計でご説明します。" },
    ],
  },
];

const allKnowledge = knowledgeCategories.flatMap((c) => c.items);

const toc = [
  { id: "guide", label: "転職ステージ別の読む順番" },
  ...knowledgeCategories.map((c, i) => ({ id: `cat-${i}`, label: c.category })),
];

export default function KnowledgeIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "エンジニア転職お役立ちガイド一覧",
    description:
      "書類・面接・年収・エージェント活用・プロセス・働き方・悩み・属性別まで、30代40代エンジニアの転職に役立つ全50記事をテーマ別に整理した一覧です。",
    url: "https://middle-engineer.com/knowledge/",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: allKnowledge.length,
      itemListElement: allKnowledge.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `https://middle-engineer.com${item.href}`,
        name: item.name,
      })),
    },
  };

  return (
    <>
      <ArticleJsonLd
        title="エンジニア転職お役立ちガイド一覧【75記事】テーマ別"
        description="書類・面接・年収・エージェント活用・プロセス・働き方・悩み・属性別まで、全50記事をテーマ別に整理した一覧です。"
        url="/knowledge/"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <Breadcrumb
        items={[
          { name: "ホーム", href: "/" },
          { name: "お役立ちガイド" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          エンジニア転職お役立ちガイド一覧【75記事】
        </h1>
        <p className="text-slate-600 leading-relaxed mb-4">
          30代・40代エンジニアの転職活動に必要な知識を、全{allKnowledge.length}記事・8テーマに整理しました。書類づくりや面接対策といった実務から、年収交渉、エージェント活用、転職後の立ち上がり、悩みやライフステージ別の事情まで、転職の全工程をカバーしています。今のフェーズに合うテーマから読み進めてください。
        </p>

        <DataNote
          surveyedAt="2026年6月"
          sources={["厚生労働省 job tag", "doda・レバテック公表値", "各サービス公式サイト"]}
        />

        <p className="text-slate-500 text-sm mb-8">最終更新: 2026年6月</p>

        {/* 目次 */}
        <nav className="bg-slate-50 border border-slate-200 rounded-lg p-5 mb-10">
          <p className="font-bold text-slate-700 mb-3 text-sm">目次</p>
          <ul className="space-y-2 text-sm grid grid-cols-1 sm:grid-cols-2">
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-petrol hover:underline">
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ガイド: 転職ステージ別の読む順番 */}
        <section id="guide" className="mb-12">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            転職ステージ別の読む順番
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            記事は数が多いため、今いるステージに合わせて読むと迷いません。転職活動は大きく4つの段階に分かれます。
          </p>
          <ol className="space-y-4 text-slate-600 leading-relaxed list-decimal pl-5">
            <li>
              <span className="font-medium text-slate-700">準備期（情報収集・自己整理）</span>
              <br />
              まずは
              <Link href="/knowledge/market-value/" className="text-petrol hover:underline">市場価値の調べ方</Link>
              と
              <Link href="/knowledge/self-analysis/" className="text-petrol hover:underline">自己分析</Link>
              で現在地を把握し、
              <Link href="/knowledge/career-plan/" className="text-petrol hover:underline">キャリアプラン</Link>
              で方向性を決めます。年代に不安がある人は
              <Link href="/knowledge/age-discrimination/" className="text-petrol hover:underline">年齢による不利</Link>
              の記事も先にご覧ください。
            </li>
            <li>
              <span className="font-medium text-slate-700">応募準備期（書類・エージェント）</span>
              <br />
              <Link href="/knowledge/resume/" className="text-petrol hover:underline">職務経歴書</Link>
              と
              <Link href="/knowledge/portfolio/" className="text-petrol hover:underline">ポートフォリオ</Link>
              を整え、
              <Link href="/knowledge/how-to-choose/" className="text-petrol hover:underline">エージェントの選び方</Link>
              ・
              <Link href="/knowledge/multiple-agents/" className="text-petrol hover:underline">複数登録</Link>
              で求人ルートを確保します。
            </li>
            <li>
              <span className="font-medium text-slate-700">選考期（面接・交渉）</span>
              <br />
              <Link href="/knowledge/tech-interview/" className="text-petrol hover:underline">技術面接</Link>
              ・
              <Link href="/knowledge/behavioral/" className="text-petrol hover:underline">行動面接</Link>
              の対策を進め、内定が出たら
              <Link href="/knowledge/salary-negotiation/" className="text-petrol hover:underline">年収交渉</Link>
              と
              <Link href="/knowledge/offer-compare/" className="text-petrol hover:underline">オファー比較</Link>
              で条件を確定します。
            </li>
            <li>
              <span className="font-medium text-slate-700">移行期（退職・入社後）</span>
              <br />
              <Link href="/knowledge/resignation/" className="text-petrol hover:underline">退職の進め方</Link>
              で円満に引き継ぎ、
              <Link href="/knowledge/first-90days/" className="text-petrol hover:underline">入社後90日プラン</Link>
              で新環境に早く馴染みます。
            </li>
          </ol>
        </section>

        {/* カテゴリ別 */}
        {knowledgeCategories.map((group, gi) => (
          <section key={gi} id={`cat-${gi}`} className="mb-10">
            <h2 className="text-xl font-bold text-slate-800 mb-2 pb-2 border-b border-slate-200">
              {group.category}
            </h2>
            <p className="text-sm text-slate-600 mb-4">{group.intro}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {group.items.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  className="block border border-slate-200 rounded-lg p-4 hover:bg-slate-50 hover:border-petrol transition-colors group"
                >
                  <h3 className="font-bold text-slate-800 text-sm group-hover:text-petrol transition-colors">{item.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {/* CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mb-10 text-center">
          <h2 className="text-xl font-bold mb-3">転職活動を始める準備はできましたか？</h2>
          <p className="text-blue-100 text-sm mb-4">
            IT特化型エージェントに登録して、アドバイザーのサポートを受けながら転職活動を進めてください。すべて無料です。
          </p>
          <Link
            href="/#ranking"
            className="inline-block bg-white text-petrol-deep font-bold py-3 px-8 rounded-lg hover:bg-petrol-soft transition-colors"
          >
            おすすめエージェントランキングを見る
          </Link>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連コンテンツ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "スキル別転職ガイド一覧", href: "/skill/" },
              { name: "キャリアパス別転職ガイド一覧", href: "/career/" },
              { name: "企業別エンジニア転職ガイド一覧", href: "/company/" },
              { name: "IT転職エージェント10社比較", href: "/compare/agents/" },
            ].map((item, i) => (
              <Link
                key={i}
                href={item.href}
                className="block border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-petrol transition-colors"
              >
                {item.name} →
              </Link>
            ))}
          </div>
        </section>
      </article>
    </>
  );
}
