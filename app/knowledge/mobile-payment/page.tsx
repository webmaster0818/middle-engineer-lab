import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "モバイル決済の仕組み｜NFC・QRコード決済・トークン化の違いを規格と法令で整理【2026年】";
const DESCRIPTION =
  "モバイル決済の仕組みを、FeliCa・EMVコンタクトレス・QRコード決済（利用者提示型・店舗提示型）の方式別に、EMVCoやキャッシュレス推進協議会の仕様、Appleの公式資料、資金決済法・割賦販売法で整理しました。経済産業省の決済手段別の推移も掲載します。";
const URL = "/knowledge/mobile-payment/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overview", label: "モバイル決済の全体像" },
  { id: "compare", label: "方式別の比較表（当サイト整理）" },
  { id: "nfc", label: "NFC・FeliCa・EMVコンタクトレスの仕組み" },
  { id: "token", label: "トークナイゼーション（カード番号の置き換え）" },
  { id: "qr", label: "QRコード決済の仕組み（CPMとMPM）" },
  { id: "law", label: "法令上の位置づけ" },
  { id: "stats", label: "決済手段別の推移（経済産業省の公表値）" },
  { id: "engineer", label: "エンジニアの業務との関係" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "モバイル決済の仕組みを簡単に言うと何ですか？",
    a: "スマートフォンなどのモバイル端末を使って店舗やオンラインで支払う仕組みです。店舗での支払いは、端末をリーダーにかざすNFC方式（FeliCa、EMVコンタクトレス）と、画面のコードを読み取るQRコード方式に大きく分かれます。NFC方式は端末とリーダーが13.56MHzの近距離無線で通信し、QRコード方式は利用者が表示したコードを店舗が読み取る利用者提示型（CPM）と、店舗のコードを利用者が読み取る店舗提示型（MPM）があります（当サイトの整理）。",
  },
  {
    q: "NFCとFeliCaの違いは何ですか？",
    a: "NFCは13.56MHzの周波数を使う近距離無線通信技術の総称で、FeliCaはソニーが開発した非接触ICカード技術方式です。ソニーの説明では、NFCフォーラムはFeliCaの通信技術をNFC-Fと呼び、ISO/IEC 14443のType A・Type B（NFC-A・NFC-B）などと並ぶ通信技術の1つとして扱っています。NFCフォーラムのユニバーサルデバイスとリーダーデバイスはNFC-Fを必ずサポートすることとなっています。",
  },
  {
    q: "Apple Payで支払うと、カード番号はお店に伝わりますか？",
    a: "Appleの公式資料では、店舗での支払いはデバイスアカウント番号と一意のセキュリティコードを使って処理され、カードの番号全体がAppleやユーザーのデバイスから加盟店に共有されることはないと説明されています。デバイスアカウント番号はiPhoneなどのSecure Elementに格納され、Apple Payサーバが管理しています。",
  },
  {
    q: "QRコード決済のCPMとMPMの違いは何ですか？",
    a: "キャッシュレス推進協議会のガイドラインでは、CPM（利用者提示型）は利用者がスマートフォンにバーコードまたはQRコードを表示して店舗の処理端末に読み取らせる方式、MPM（店舗提示型）は店舗に設置されたQRコードや店舗側の端末に表示されたQRコードを利用者がスマートフォンで読み取る方式と定義されています。CPMではワンタイムトークンに有効時間（5分程度が目安）を設定することが求められ、印刷して繰り返し使う静的なMPMのQRコードではワンタイムトークンによる偽造防止ができないため、貼り換えや偽造への対策が求められています。",
  },
  {
    q: "QRコード決済は通信がない場所でも使えますか？",
    a: "キャッシュレス推進協議会の利用者提示型（CPM）のガイドラインでは、決済IDの生成とQRコード等の表示はすべてオンラインで実施しなければならないとしています。通信環境が悪い場合などに一時的にオフラインで処理する仕組みは否定されていませんが、その場合はオンラインと同等相当の安全性を確保できる代替的なセキュリティ対策が求められます。実際の対応はサービスごとに異なるため、各事業者の案内をご確認ください。",
  },
  {
    q: "モバイル決済にはどのような法律が関係しますか？",
    a: "支払いの原資によって関係する法律が変わります。あらかじめ対価を払って残高を持つ電子マネーなどは資金決済法の前払式支払手段（第3条）、銀行等以外の者による送金は資金移動業（第2条第2項）、クレジットカードを使う場合は割賦販売法が関係します。割賦販売法第35条の16は、加盟店のほか、クレジットカード番号等を別の決済用情報と結び付けて利用者に提供する事業者にも、番号の適切な管理を義務付けています。個別のサービスがどれに当たるかは、事業者の登録状況や利用規約でご確認ください。",
  },
  {
    q: "コード決済の利用はどのくらい増えていますか？",
    a: "経済産業省の公表値では、コード決済の決済額は2018年の0.2兆円から2025年には16.6兆円となり、キャッシュレス決済額に占める割合は0.2％から10.2％に上がりました。2025年のキャッシュレス決済比率（国内指標）は58.0％です。なお、コード決済の決済額にはクレジットカード等と紐付けた利用分やチャージ分は含まれていません。",
  },
];

type CompareRow = {
  method: string;
  channel: string;
  token: string;
  auth: string;
  rule: string;
};

const compareRows: CompareRow[] = [
  {
    method: "FeliCa（交通系ICカード・電子マネー）",
    channel: "NFC-F（13.56MHz）。ISO/IEC 18092、JIS X 6319-4、NFCフォーラムが定める通信方式の1つ［S1］。カードの場合、リーダー／ライターにかざすと約0.1秒で読み書き［S2］",
    token: "Appleウォレットに追加した場合、Secure Element用のデバイスアカウント番号を作成し、残高は暗号化してSecure Element内のアプレットに保存［S8］",
    auth: "Appleウォレットの交通系ICカードは既定でエクスプレスカード（Face ID・Touch ID・パスコード不要）。電子マネーカードはエクスプレスモードに非対応［S8］",
    rule: "規格：FeliCa（ソニー）、NFCフォーラム仕様［S1］。法令：対価を得て発行される電子マネーは資金決済法第3条第1項の「前払式支払手段」の定義に沿うもの［S12］",
  },
  {
    method: "EMVコンタクトレス（クレジットカード・デビットカードのタッチ決済）",
    channel: "NFC。チップと端末の通信・処理をEMV Contactless Chip仕様とContactless Kernel仕様で定義［S4］。iPhoneではNFCコントローラがSecure Elementと端末の通信を中継し、支払いの詳細情報はアプリケーションプロセッサに到達しない［S6］",
    token: "取引ごとに1回限りのセキュリティコードを生成［S4］。Apple Payはデバイスアカウント番号と一意のセキュリティコードで処理し、カード番号全体は加盟店に共有されない［S7］",
    auth: "Apple Payは生体認証・パスコード等による承認がない限り支払い情報を送信しない［S7］。一部の交通機関ではエクスプレスカードとして認証なしで支払える設定がある［S8］",
    rule: "規格：EMV Contactless（EMVCo）［S4］、EMV Payment Tokenisation［S5］。法令：クレジットカードの場合は割賦販売法第35条の16（番号の適切な管理）・第35条の17の15（不正利用の防止）［S13］",
  },
  {
    method: "QRコード決済：利用者提示型（CPM）",
    channel: "利用者がスマートフォンにバーコード・QRコードを表示し、店舗の処理端末が読み取る［S10 用語集］。統一QRコードはEMV仕様（CPM）をベースにした協議会の仕様で、128byte以下を推奨［S10 p.5-6］。統一バーコードはCode128形式［S10 p.4］",
    token: "QRコード等内のワンタイムトークンに有効時間を設定（5分（300秒）程度が目安）。再生成した場合は従前のQRコード等を無効化［S10 p.15-16］",
    auth: "決済IDの生成と表示はすべてオンラインで実施（一時的なオフライン処理には同等の代替策が必要）［S10 p.16］。利用者のモバイルデバイスとアプリの紐づけ（基礎認証）と、利用時認証の組み合わせ［S10 p.14-15］",
    rule: "規格：コード決済に関する統一技術仕様ガイドライン【利用者提示型】Ver.1.2［S10］。法令：残高・送金・クレジットカードなど、支払いの原資により資金決済法・割賦販売法［S12・S13］",
  },
  {
    method: "QRコード決済：店舗提示型（MPM・静的）",
    channel: "あらかじめ印刷して店舗に設置したQRコードを、利用者がスマートフォンで読み取る［S11 用語集］。EMV仕様（MPM）に準拠し、静的／動的フラグは“11”、データ容量の上限は512byte［S11 p.6・p.8］",
    token: "同じQRコードを繰り返し使うため、ワンタイムトークン等による偽造防止策は行えない。複製しにくい素材への印刷や、上から別のQRコードが貼られていないかの定期確認などで対策［S11 p.37-38］",
    auth: "店舗は、原則として利用者のスマートフォンに表示された決済完了画面を目で見て決済の完了を確認［S11 p.38］",
    rule: "規格：コード決済に関する統一技術仕様ガイドライン【店舗提示型】Ver.3.0［S11］。法令：CPMと同じく支払いの原資による［S12・S13］",
  },
  {
    method: "QRコード決済：店舗提示型（MPM・動的）",
    channel: "決済の都度、店舗側の動的QRコード表示端末で生成したQRコードを、利用者がスマートフォンで読み取る［S11 用語集］。静的／動的フラグは“12”［S11 p.15］",
    token: "決済ごとに新しいQRコードを生成（ガイドラインの定義による）［S11 用語集］",
    auth: "利用者のモバイルデバイスとアプリの紐づけ、決済時（QRコード読み取り時）の本人認証を推奨［S11 p.36-37］",
    rule: "規格・法令：静的なMPMと同じ［S11・S12・S13］",
  },
];

const amountRows = [
  { year: "2018年", total: "73.7", ratio: "29.8％", credit: "66.7（90.5％）", debit: "1.3（1.8％）", emoney: "5.5（7.4％）", code: "0.2（0.2％）" },
  { year: "2019年", total: "81.9", ratio: "33.4％", credit: "73.4（89.7％）", debit: "1.7（2.1％）", emoney: "5.8（7.0％）", code: "1.0（1.2％）" },
  { year: "2020年", total: "85.8", ratio: "37.3％", credit: "74.5（86.8％）", debit: "2.2（2.5％）", emoney: "6.0（7.0％）", code: "3.2（3.7％）" },
  { year: "2021年", total: "95.0", ratio: "40.0％", credit: "81.0（85.3％）", debit: "2.7（2.8％）", emoney: "6.0（6.3％）", code: "5.3（5.6％）" },
  { year: "2022年", total: "111.0", ratio: "44.0％", credit: "93.8（84.5％）", debit: "3.2（2.9％）", emoney: "6.1（5.5％）", code: "7.9（7.1％）" },
  { year: "2023年", total: "126.7", ratio: "48.4％", credit: "105.7（83.5％）", debit: "3.7（2.9％）", emoney: "6.4（5.1％）", code: "10.9（8.6％）" },
  { year: "2024年", total: "141.0", ratio: "52.8％", credit: "116.9（82.9％）", debit: "4.4（3.1％）", emoney: "6.2（4.4％）", code: "13.5（9.6％）" },
  { year: "2025年", total: "162.7", ratio: "58.0％", credit: "134.6（82.7％）", debit: "5.5（3.4％）", emoney: "6.0（3.7％）", code: "16.6（10.2％）" },
];

const countRows = [
  { year: "2018年", credit: "10,060", debit: "240", emoney: "5,853", code: "52", total: "16,205" },
  { year: "2019年", credit: "11,423", debit: "341", emoney: "6,234", code: "816", total: "18,814" },
  { year: "2020年", credit: "12,705", debit: "495", emoney: "5,923", code: "2,718", total: "21,841" },
  { year: "2021年", credit: "13,936", debit: "623", emoney: "5,740", code: "4,895", total: "25,195" },
  { year: "2022年", credit: "15,849", debit: "742", emoney: "5,882", code: "7,040", total: "29,513" },
  { year: "2023年", credit: "17,866", debit: "867", emoney: "6,154", code: "9,361", total: "34,248" },
  { year: "2024年", credit: "20,277", debit: "1,041", emoney: "6,009", code: "11,514", total: "38,841" },
  { year: "2025年", credit: "22,832", debit: "1,371", emoney: "5,803", code: "13,496", total: "43,502" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const thR = "border border-slate-200 px-3 py-2 text-right";
const td = "border border-slate-200 px-3 py-2 align-top";
const tdR = "border border-slate-200 px-3 py-2 text-right";

export default function MobilePaymentKnowledgePage() {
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
          { name: "モバイル決済の仕組み" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          モバイル決済の仕組み｜NFC・QRコード決済・トークン化の違いを規格と法令で整理
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月29日 | 公式資料の確認日: 2026年11月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】モバイル決済の仕組み</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>店舗でのモバイル決済は、端末をリーダーにかざして13.56MHzの近距離無線（NFC）で通信する方式（FeliCa・EMVコンタクトレス）と、画面に表示したQRコード等を読み取る方式（利用者提示型CPM・店舗提示型MPM）に分かれます。どちらも、カード番号などの本来の情報をそのまま渡さない工夫が規格で定められています。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・NFC方式：Apple Payでは、カード番号の代わりにSecure Elementに格納した「デバイスアカウント番号」と取引ごとのセキュリティコードで支払いを処理し、カード番号全体は加盟店に共有されません（Appleの公式資料）</li>
              <li>・トークン化：EMVCoのPayment Tokenisationは、カード番号（PAN）を特定の加盟店・端末・支払い場面でしか使えない代替値（トークン）に置き換える仕組みです</li>
              <li>・QRコード方式：利用者提示型ではQRコード内のワンタイムトークンに5分程度の有効時間を設定し、店舗提示型の印刷されたQRコードでは貼り換え・偽造への対策が求められます（キャッシュレス推進協議会のガイドライン）</li>
              <li>・法令：残高型の電子マネーは資金決済法、クレジットカードを使う場合は割賦販売法が関係し、カード番号を別の決済用情報と結び付けて提供する事業者にも番号の適切な管理が義務付けられています</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          本記事では、ソニー・NFCフォーラム・EMVCoの技術資料、Appleのプラットフォームセキュリティガイド、一般社団法人キャッシュレス推進協議会の統一技術仕様ガイドライン、e-Gov法令APIで取得した資金決済法と割賦販売法の条文をもとに、モバイル決済の方式ごとの仕組みを整理します。あわせて、経済産業省が公表している決済手段別の決済額と件数の推移を表にまとめました。フィンテックの定義や金融庁の登録業者数は<Link href="/knowledge/fintech/" className="text-blue-600 hover:underline">フィンテックとは</Link>でご説明しています。
        </p>

        <DataNote
          surveyedAt="2026年11月29日"
          sources={["ソニー「NFCについて」", "NFC Forum「NFC Technology」", "EMVCo「EMV Contactless Chip」「EMV Payment Tokenisation」", "Apple「Appleプラットフォームのセキュリティ」", "キャッシュレス推進協議会「コード決済に関する統一技術仕様ガイドライン」", "e-Gov法令API（資金決済法・割賦販売法）", "経済産業省「2025年のキャッシュレス決済比率を算出しました」"]}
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

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">モバイル決済の全体像</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            モバイル決済は、支払いの際に端末と店舗の間でどのように情報を受け渡すか（通信の方式）と、支払いの原資が何か（電子マネーの残高、クレジットカード、銀行口座など）の2つの軸に分けて考えると整理しやすくなります。本記事では前者を「方式」、後者を「法令上の位置づけ」として扱います（当サイトの整理）。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>NFC方式</strong>：スマートフォンやカードを店舗のリーダーにかざし、近距離無線で通信します。日本の交通系ICカードや電子マネーで使われるFeliCaと、国際ブランドのクレジットカード・デビットカードのタッチ決済で使われるEMVコンタクトレスがあります。</li>
            <li><strong>QRコード方式</strong>：利用者のスマートフォンに表示したコードを店舗が読み取る利用者提示型（CPM：Consumer-Presented Mode）と、店舗のQRコードを利用者が読み取る店舗提示型（MPM：Merchant-Presented Mode）があります。</li>
            <li><strong>アプリ内・Web上の支払い</strong>：店舗の端末を介さず、アプリやWebサイトから支払い情報を送ります。Apple PayやGoogle Payでは、カード番号の代わりに暗号化された支払いデータ（トークン）が加盟店側に渡されます。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            いずれの方式でも、カード番号などの本来の情報が盗まれても使われにくくするために、取引ごとに変わる値やトークンを使う仕組みが規格やガイドラインで定められています。次の章で、方式ごとの違いを1つの表にまとめます。
          </p>
        </section>

        <section id="compare" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">方式別の比較表（当サイト整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            当サイトでは、2026年11月29日に下記の一次資料を取得して読み、方式ごとに「通信・読み取り」「使い捨ての要素・トークン」「本人認証・確認」「関係する規格・法令」を整理しました。各セルの［S1］などは、本章の下に記載した出典の番号です。Apple Payの記述はAppleの公式資料によるもので、他社のウォレットやカード会社の実装が同じであるとは限りません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>方式</th>
                  <th className={th}>通信・読み取り</th>
                  <th className={th}>使い捨ての要素・トークン</th>
                  <th className={th}>本人認証・確認</th>
                  <th className={th}>関係する規格・法令</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.method}>
                    <td className={`${td} font-medium`}>{r.method}</td>
                    <td className={td}>{r.channel}</td>
                    <td className={td}>{r.token}</td>
                    <td className={td}>{r.auth}</td>
                    <td className={td}>{r.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-slate-500 mt-2 leading-6 break-all">
            <li>［S1］ソニー「NFCについて」［S2］ソニー「FeliCaってなに？」［S4］EMVCo「EMV Contactless Chip」［S5］EMVCo「EMV Payment Tokenisation」</li>
            <li>［S6］Apple「Apple Payがユーザの購入を保護する方法」［S7］Apple「Apple Payを使ってカードで支払う」［S8］Apple「Appleウォレットに交通系ICカードや電子マネーカードを追加する」</li>
            <li>［S10］キャッシュレス推進協議会「コード決済に関する統一技術仕様ガイドライン【利用者提示型】」Ver.1.2（2019年10月31日）［S11］同【店舗提示型】Ver.3.0（2022年11月8日）。ページ番号は各PDFの本文に印字されたページです</li>
            <li>［S12］資金決済に関する法律 ［S13］割賦販売法（いずれもe-Gov法令APIで取得）。URLは「出典一覧」に記載しています</li>
            <li>※ 表の要約と分類は当サイトによるものです。法令の該当性は個別のサービス内容によって異なります。</li>
          </ul>
        </section>

        <section id="nfc" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">NFC・FeliCa・EMVコンタクトレスの仕組み</h2>
          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">NFCとは</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            ソニーは、NFC（Near Field Communication）を「13.56 MHzの周波数を利用する通信距離10cm程度の近距離無線通信技術」と説明しています。国際標準規格ISO/IEC 18092（NFCIP-1）に由来し、その後ISO/IEC 21481（NFCIP-2）でISO/IEC 14443とISO/IEC 15693を含む形に拡張されました。業界団体のNFCフォーラムは、NXPセミコンダクターズ・ノキア・ソニーの3社を設立メンバーとして2004年に発足しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            NFCフォーラムの技術解説では、NFCの典型的な通信距離を最大2cm、データ速度を46kbit/sから1.7Mbit/sとしており、同フォーラムの認証で適合を確認する距離は5mmとされています。通信距離の記載は資料によって異なるため、上記はいずれも目安としてご覧ください。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            決済で使われるのは、NFCフォーラムが定める動作モードのうち「カードエミュレーションモード」です。スマートフォンなどが非接触カードとして振る舞うため、店舗側は相手がスマートフォンであることを意識せずにカードとして処理できます。NFCフォーラムは、カードのエミュレーションを端末内のセキュアエレメント（Secure Element）で行う方式と、端末のアプリ（HCE：Host Card Emulation）で行う方式を説明しています。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">FeliCa（NFC-F）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            FeliCaはソニーの非接触ICカード技術方式です。ソニーによると、カードを対応のリーダー／ライターにかざすと約0.1秒でデータの読み書きができ、2001年に導入されたJR東日本の「Suica」以来、交通機関の乗車券や、楽天Edy・nanaco・WAONなどの電子マネーに採用されています。最新のFeliCa Standard ICチップ群はISO/IEC 15408 EAL5+以上の認証を取得しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            NFCフォーラムは、ISO/IEC 14443のType A・Type Bの通信技術をNFC-A・NFC-B、FeliCaの通信技術をNFC-F、ISO/IEC 15693の特定の通信技術をNFC-Vと呼び、4つを等価に扱う仕様を開発しています。ソニーの説明では、NFC-FはNFCフォーラムのユニバーサルデバイスとリーダーデバイスが必ずサポートすることとなっており、NFC対応のスマートフォンはNFC-Fのカードや機器と通信できます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            スマートフォンに交通系ICカードを入れた場合の扱いについて、Appleは次のように説明しています。物理カードから残高を移す際は発行会社が物理カードを認証し、Secure Element用のデバイスアカウント番号を作成します。残高は暗号化され、Secure Element内の指定されたアプレットに保存されます。交通系ICカードは既定でエクスプレスカードとして使え、Face ID・Touch ID・パスコードなしで改札や支払いに使えますが、電子マネーカードはエクスプレスモードに対応していません。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">EMVコンタクトレス（タッチ決済）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            EMVCoは、国際的なカード決済の技術仕様を管理する団体です。EMVCoの説明では、EMV Contactless Chipは非接触ICカードとNFC対応のモバイル端末による店頭決済を支える仕様で、利用者が端末をかざす（wave or tap）と取引が完了し、不正防止のために取引ごとに1回限りのセキュリティコードが生成されます。チップと端末の通信・処理は、EMV Chip仕様とEMV Contactless Kernel仕様で定められています。国際ブランドごとに非接触カーネルの仕様があり、EMVCoはそれらをBook C-Xとして公開しています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            iPhoneでの処理の流れは、Appleのプラットフォームセキュリティガイドに記載されています。Secure Elementは業界標準の認定チップで、Java Cardプラットフォームを実行し、EMVCoのセキュリティ評価プロセスに従って認定されています。NFCコントローラは、近くにあるPOS端末からの要求だけを非接触型トランザクションとして処理します。利用者が生体認証やパスコードで承認すると、Secure Element内のペイメントアプレットが応答を作成し、NFCコントローラがそれを端末に送ります。このため、支払いの詳細情報はNFCフィールド内にとどまり、アプリケーションプロセッサには到達しないと説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            iPhoneアプリでNFCを扱う開発に関心がある方は<Link href="/knowledge/iphone-app/" className="text-blue-600 hover:underline">iPhoneアプリの作り方</Link>、端末やリーダー側の開発は<Link href="/knowledge/embedded-engineer/" className="text-blue-600 hover:underline">組み込みエンジニアの仕事内容</Link>もあわせてご覧ください。
          </p>
        </section>

        <section id="token" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">トークナイゼーション（カード番号の置き換え）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            トークナイゼーション（トークン化）は、カード番号（PAN：Primary Account Number）を別の値に置き換えて、漏えいしたときの被害を小さくする仕組みです。EMVCoは、EMV Payment Tokenisationを、不正を行う者にとって最も価値のあるPANを取り除き、固有の代替値（ペイメントトークン）に置き換えることで、店頭・EC・リモート決済の安全性を高めるものと説明しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>使える範囲の限定</strong>：EMVのペイメントトークンは、特定の加盟店・端末・支払い場面に使い方が制約されます。</li>
            <li><strong>決済の全経路で使用</strong>：購買時点からアクワイアラ、ペイメントネットワークを経て、カード発行会社のオーソリ（承認）までトークンのまま流れます。加盟店とアクワイアラの間だけで行うような他のトークン化とも併用できます。</li>
            <li><strong>登録制度</strong>：EMVCoは、トークンを発行するトークンサービスプロバイダ（TSP）にTSPコードを割り当て、金融機関がPAR（Payment Account Reference）でトークンとPANを結び付けられるようBIN Controller IDを管理しています。</li>
            <li><strong>仕様書</strong>：役割・機能・要件は「EMV Payment Tokenisation Specification – Technical Framework」で定められており、2026年11月29日時点のEMVCoのページには、v2.4のドラフトに対するコメント募集（2026年5月1日締切）の掲載があります。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            Apple Payの「デバイスアカウント番号」は、この考え方を端末に当てはめたものと読むことができます（当サイトの解釈）。Appleの資料では、カードを追加するとカード発行会社やペイメントネットワークが追加を承認し、カードがSecure Elementにバインドされます。Apple Payサーバは、Secure Elementに格納されているデバイスアカウント番号を管理し、店舗ではデバイスアカウント番号と一意のセキュリティコードで支払いが処理されます。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            アプリ内・Web上の支払いでも、加盟店はカード番号そのものではなく暗号化されたデータを受け取ります。Appleの資料では、Secure Elementで作成・暗号化された支払い資格情報をApple Payサーバが復号し、加盟店固有の鍵で再暗号化してから加盟店に渡します。また、iOS 16以降では、端末に依存しない「加盟店トークン」により、利用者が端末からカードを削除しても定期的な支払いを続けられるようになっています。Googleの開発者向け資料でも、Google Pay APIは利用者が選んだ支払い方法の支払いトークンをアプリに返し、アプリのバックエンドがそれを支払いサービスプロバイダに送る流れが説明されています。
          </p>
          <p className="text-xs text-slate-500">※ EMVCo・Apple・Googleの資料をもとにした要約です。トークンの形式や発行の仕組みはカード会社・ウォレットごとに異なる場合があります。</p>
        </section>

        <section id="qr" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">QRコード決済の仕組み（CPMとMPM）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            日本のQRコード決済（コード決済）の技術仕様は、一般社団法人キャッシュレス推進協議会の「コード決済に関する統一技術仕様ガイドライン」にまとめられています。ガイドラインはQRコード等の乱立による店舗と利用者の混乱を防ぐことを目的としており、強制力はないものの、コード決済関連事業者に遵守を求めています。利用者提示型（CPM）と店舗提示型（MPM）で別々のガイドラインがあります。
          </p>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">利用者提示型（CPM）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            CPMは、利用者がスマートフォンにバーコードまたはQRコードを表示し、店舗のPOSなどの処理端末に読み取らせる方式です。ガイドライン（Ver.1.2）の主な技術要件は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>データ形式</strong>：統一QRコードは、EMVCoの「EMV QR Code Specification for Payment Systems」のCPM仕様をベースに、よりデータ容量の少ない協議会独自の仕様として定められています。データはBase64でエンコードし、読み取り速度を考慮して128byteを上限とすることが推奨されています（p.5-6）。統一バーコードはCode128形式です（p.4）。</li>
            <li><strong>識別子</strong>：決済サービスごとに8桁の数字の「事業者識別コード」が割り当てられ、決済IDは事業者識別コードとトークン部で構成されます（用語集・p.6）。</li>
            <li><strong>ワンタイムトークン</strong>：表示したQRコード等の画像を第三者に使われないよう、QRコード等内のワンタイムトークンに有効時間を設定しなければなりません。有効時間は各事業者の判断ですが、5分（300秒）程度が目安とされています。新しいコードを生成したときは、従前のコードを速やかに無効化します（p.15-16）。</li>
            <li><strong>オンライン処理</strong>：決済IDの生成とQRコード等の表示はすべてオンラインで実施することとされています。一時的にオフラインで処理する仕組みを導入する場合は、同等相当の安全性を確保できる代替策が必要です（p.16）。</li>
            <li><strong>取引通知</strong>：決済の都度、利用者に取引が行われた旨を通知しなければならず、手段としてプッシュ通知・メール・SMSなどが推奨されています（p.17）。</li>
          </ul>

          <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3">店舗提示型（MPM）</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            MPMは、店舗に設置されたQRコードや、店舗側の端末に表示されたQRコードを、利用者がスマートフォンで読み取る方式です。ガイドライン（Ver.3.0）は、印刷して繰り返し使う「静的QRコード」と、決済の都度生成する「動的QRコード」を分けて定めています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>データ形式</strong>：統一静的QRコードはEMV仕様（MPM）に従い、静的／動的フラグ（Point of Initiation Method）は静的が“11”、動的が“12”です。データ容量はEMV仕様に従い512byteが上限です（p.6・p.8・p.15）。</li>
            <li><strong>店舗の識別</strong>：店舗ごとに29桁の数字の「統一店舗識別コード」が使われます。協議会が発行するJPQRでは、国内のコード決済事業者が使う統一店舗識別コードはID26に格納されます（用語集・p.8）。</li>
            <li><strong>静的QRコードの管理</strong>：同じQRコードを繰り返し使うため、ワンタイムトークンによる偽造防止策が行えません。そのため、複製しにくいパネルや特殊な用紙への印刷、上から別のQRコードが貼られていないかの定期確認、店舗自身による試し決済などの対策が例示されています（p.37-38）。</li>
            <li><strong>決済完了の確認</strong>：静的QRコードでは、店舗が利用者のスマートフォンに表示された決済完了画面を目で見て確認するのが原則です。スクリーンショットや偽造した画面による不正を防ぐため、決済完了画面にアニメーションやタイムスタンプを表示するなどの工夫が例示されています（p.38-39）。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed">
            CPMとMPMの違いを当サイトでまとめると、CPMは「利用者側が使い捨てのコードを毎回出す」方式、静的なMPMは「店舗側の固定のコードを利用者が読む」方式です。後者は店舗の端末がなくても導入できる一方で、コードの貼り換えや完了画面の偽装といった、店舗側での確認が必要なリスクを抱えています（当サイトの整理）。
          </p>
        </section>

        <section id="law" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">法令上の位置づけ</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            モバイル決済そのものを定義した法律はなく、支払いの原資と事業者の役割によって関係する法律が決まります（当サイトの整理）。2026年11月29日にe-Gov法令APIで取得した条文から、主な規定を整理しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>支払いの原資・役割</th>
                  <th className={th}>関係する主な条文</th>
                  <th className={th}>条文の要点（当サイト要約）</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className={td}>あらかじめ対価を払って持つ残高（電子マネーなど）</td>
                  <td className={td}>資金決済法 第3条第1項（前払式支払手段）</td>
                  <td className={td}>金額に応ずる対価を得て、電子機器などに記録して発行され、発行者等から物品・役務を受ける際に代価の弁済に使えるもの</td>
                </tr>
                <tr>
                  <td className={td}>銀行等以外の者による送金</td>
                  <td className={td}>資金決済法 第2条第2項（資金移動業）</td>
                  <td className={td}>銀行等以外の者が為替取引を業として営むこと</td>
                </tr>
                <tr>
                  <td className={td}>クレジットカード（カード会社・加盟店など）</td>
                  <td className={td}>割賦販売法 第35条の16第1項</td>
                  <td className={td}>カード会社、加盟店、決済代行業者などの「クレジットカード番号等取扱業者」に、番号の漏えい・滅失・毀損の防止など適切な管理のための措置を義務付け</td>
                </tr>
                <tr>
                  <td className={td}>カード番号を別の決済用情報と結び付けて提供する事業者</td>
                  <td className={td}>割賦販売法 第35条の16第1項第5号・第6号</td>
                  <td className={td}>利用者からカード番号の提供を受けて、それ以外の番号・記号などの「決済用情報」と結び付けて利用者に提供する事業者と、その委託を受けて管理する事業者も取扱業者に含まれる</td>
                </tr>
                <tr>
                  <td className={td}>加盟店</td>
                  <td className={td}>割賦販売法 第35条の17の15</td>
                  <td className={td}>経済産業省令で定める基準に従い、カード番号等の不正な利用を防止するために必要な措置を講じる</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：e-Gov法令API「資金決済に関する法律」（平成二十一年法律第五十九号）、「割賦販売法」（昭和三十六年法律第百五十九号）。2026年11月29日取得。要約は当サイトによるもので、条文の正確な内容は原文をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            割賦販売法第35条の16第1項第5号の「決済用情報」は、条文上「当該クレジットカード番号等以外の番号、記号その他の情報であつて、当該利用者がそれを提示し又は通知して」商品の購入などができるものと定義されています。クレジットカードを登録して支払うコード決済やウォレットのように、カード番号を別の識別子に置き換えて使わせるサービスは、この規定との関係を確認する必要があると当サイトでは考えています。個別のサービスが該当するかどうかは、経済産業省や事業者の公表情報でご確認ください。
          </p>
          <p className="text-slate-600 leading-relaxed">
            コード決済の残高が前払式支払手段と資金移動業のどちらに当たるかは、サービスの設計によって異なります。登録の種類ごとの業者数や、前払式支払手段の第三者型・自家型の違いは<Link href="/knowledge/fintech/" className="text-blue-600 hover:underline">フィンテックとは（主な分野と日本の法律）</Link>で整理しています。
          </p>
        </section>

        <section id="stats" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">決済手段別の推移（経済産業省の公表値）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            経済産業省は、キャッシュレス決済比率を毎年算出しています。2026年3月31日の発表（2026年6月18日に関連資料差し替え）に掲載された内訳表から、2018〜2025年の決済手段別の決済額を当サイトで転記しました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={thR}>キャッシュレス決済額（兆円）</th>
                  <th className={thR}>比率（国内指標）</th>
                  <th className={thR}>クレジット</th>
                  <th className={thR}>デビット</th>
                  <th className={thR}>電子マネー</th>
                  <th className={thR}>コード決済</th>
                </tr>
              </thead>
              <tbody>
                {amountRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdR}>{r.total}</td>
                    <td className={tdR}>{r.ratio}</td>
                    <td className={tdR}>{r.credit}</td>
                    <td className={tdR}>{r.debit}</td>
                    <td className={tdR}>{r.emoney}</td>
                    <td className={tdR}>{r.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：経済産業省「2025年のキャッシュレス決済比率を算出しました」掲載の「キャッシュレス決済額及び比率の内訳の推移」。決済手段の列は決済額（兆円）で、括弧内はキャッシュレス決済額に占める割合です。比率は小数点第二位以下を四捨五入した値です。国民経済計算の2020年改定基準の適用により、2024年以前の比率も遡って見直されています。コード決済の決済額は、クレジットカード・ブランドデビットカードと紐付けた利用分と、これらからのチャージ分を除いた値です。</p>

          <h3 className="text-lg font-bold text-slate-800 mt-8 mb-3">2018年から2025年の変化（当サイト算出）</h3>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li>キャッシュレス決済額の合計は73.7兆円から162.7兆円へ約2.2倍になりました。</li>
            <li>クレジットカードは約2.0倍、デビットカードは約4.2倍でした。</li>
            <li>電子マネーは5.5兆円から6.0兆円（約1.1倍）とほぼ横ばいで、キャッシュレス決済額に占める割合は7.4％から3.7％に下がりました。</li>
            <li>コード決済は0.2兆円から16.6兆円となり、割合は0.2％から10.2％に上がりました。2018年の値が小さく四捨五入の影響が大きいため、倍率は算出していません。2021年（5.3兆円）と比べると約3.1倍です。</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            同じ発表では、参考情報として決済手段別の支払件数も公表されています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>年</th>
                  <th className={thR}>クレジットカード</th>
                  <th className={thR}>デビットカード</th>
                  <th className={thR}>電子マネー</th>
                  <th className={thR}>コード決済</th>
                  <th className={thR}>合計</th>
                </tr>
              </thead>
              <tbody>
                {countRows.map((r) => (
                  <tr key={r.year}>
                    <td className={td}>{r.year}</td>
                    <td className={tdR}>{r.credit}</td>
                    <td className={tdR}>{r.debit}</td>
                    <td className={tdR}>{r.emoney}</td>
                    <td className={tdR}>{r.code}</td>
                    <td className={tdR}>{r.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">単位：百万件。出典：経済産業省「2025年のキャッシュレス決済比率を算出しました」掲載の「キャッシュレス決済手段別の支払件数」。元データはクレジットカードが日本クレジット協会「クレジットカード動態調査」（主要26社への調査）、デビットカードと電子マネーが日本銀行「決済動向」、コード決済がキャッシュレス推進協議会「コード決済利用動向調査」です。クレジットカードを紐付けたコード決済で支払った場合は両方で数えられており、重複があります。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            2025年の件数を当サイトで割合にすると、クレジットカード52.5％、コード決済31.0％、電子マネー13.3％、デビットカード3.2％です。決済額ではコード決済が10.2％であるのに対して件数では約3割を占めており、少額の支払いで多く使われている傾向がうかがえます。ただし、件数には上記の重複があり、決済額の集計範囲とも異なるため、目安としてご覧ください。
          </p>
        </section>

        <section id="engineer" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">エンジニアの業務との関係</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            モバイル決済の開発では、本記事で取り上げた規格やガイドラインが設計の前提になります。たとえば、QRコード決済のアプリやサーバでは、ワンタイムトークンの有効時間と無効化、端末とアカウントの紐づけ、取引通知などがガイドラインの要件として示されています。ウォレットやカード決済を組み込む加盟店側の開発では、カード番号を自社で保持しない設計が重要になります。Googleの開発者向け資料では、Google Pay APIの直接統合を利用できるのは、認定セキュリティ評価機関の検証を受けたPCI DSS準拠の販売者に限られると説明されています。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            また、Apple Payに対応するWebサイトはAppleへのドメイン登録とHTTPSでの提供が必要で、取引ごとにAppleが発行したTLSクライアント証明書を使って加盟店セッションを取得する必要があります。決済の仕組みは、ネットワーク、暗号、法令の知識が組み合わさる分野であり、情報セキュリティの資格学習とも重なる部分があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>フィンテック企業への転職の進め方：<Link href="/industry/fintech/" className="text-blue-600 hover:underline">フィンテック業界へのエンジニア転職ガイド</Link></li>
            <li>コード決済事業者の例：<Link href="/company/paypay/" className="text-blue-600 hover:underline">PayPayへのエンジニア転職</Link></li>
            <li>金融機関のシステム開発経験を生かす方法：<Link href="/industry/finance/" className="text-blue-600 hover:underline">金融業界からフィンテック転職ガイド</Link></li>
            <li>セキュリティの知識を示す資格：<Link href="/cert/security-specialist/" className="text-blue-600 hover:underline">情報処理安全確保支援士</Link></li>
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
            <li>［S1］ソニー「NFCについて」：https://www.sony.co.jp/Products/felica/NFC/</li>
            <li>［S2］ソニー「FeliCaってなに？」：https://www.sony.co.jp/Products/felica/about/</li>
            <li>［S3］NFC Forum「NFC Technology」：https://nfc-forum.org/learn/nfc-technology/</li>
            <li>［S4］EMVCo「EMV Contactless Chip」：https://www.emvco.com/emv-technologies/emv-contactless-chip/</li>
            <li>［S5］EMVCo「EMV Payment Tokenisation」：https://www.emvco.com/emv-technologies/payment-tokenisation/</li>
            <li>［S6］Apple「Apple Payがユーザの購入を保護する方法」（Appleプラットフォームのセキュリティ）：https://support.apple.com/ja-jp/guide/security/seccb53a35f0/web</li>
            <li>［S7］Apple「Apple Payを使ってカードで支払う」：https://support.apple.com/ja-jp/guide/security/secfbd5c0e54/web</li>
            <li>［S8］Apple「Appleウォレットに交通系ICカードや電子マネーカードを追加する」：https://support.apple.com/ja-jp/guide/security/seccba2be6de/web</li>
            <li>［S9］Apple「Apple Payのコンポーネントのセキュリティ」：https://support.apple.com/ja-jp/guide/security/sec2561eb018/web</li>
            <li>Apple「クレジットカードまたはデビットカードをApple Payに追加する」：https://support.apple.com/ja-jp/guide/security/secdc2567239/web</li>
            <li>［S10］一般社団法人キャッシュレス推進協議会「コード決済に関する統一技術仕様ガイドライン【利用者提示型】CPM」Ver.1.2：https://paymentsjapan.or.jp/wp-content/uploads/2022/02/CPM_Guideline_1.2.pdf</li>
            <li>［S11］一般社団法人キャッシュレス推進協議会「コード決済に関する統一技術仕様ガイドライン【店舗提示型】MPM」Ver.3.0：https://paymentsjapan.or.jp/wp-content/uploads/2022/11/MPM_Guideline_3.0.pdf</li>
            <li>一般社団法人キャッシュレス推進協議会「ガイドライン類」：https://paymentsjapan.or.jp/publications/guidelines/</li>
            <li>［S12］資金決済に関する法律（e-Gov法令API）：https://laws.e-gov.go.jp/api/2/law_data/421AC0000000059</li>
            <li>［S13］割賦販売法（e-Gov法令API）：https://laws.e-gov.go.jp/api/2/law_data/336AC0000000159</li>
            <li>［S14］経済産業省「2025年のキャッシュレス決済比率を算出しました」：https://www.meti.go.jp/press/2025/03/20260331006/20260331006.html</li>
            <li>［S15］Google for Developers「Google Pay API 概要（Android）」：https://developers.google.com/pay/api/android/overview?hl=ja</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "フィンテックとは", href: "/knowledge/fintech/" },
              { name: "フィンテック業界へのエンジニア転職ガイド", href: "/industry/fintech/" },
              { name: "PayPayへのエンジニア転職", href: "/company/paypay/" },
              { name: "ブロックチェーンの仕組み", href: "/knowledge/blockchain/" },
              { name: "IoTとは", href: "/knowledge/iot/" },
              { name: "情報処理安全確保支援士", href: "/cert/security-specialist/" },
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
