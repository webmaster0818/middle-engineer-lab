import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "能動的サイバー防御とは？2026年10月に始まった制度の内容・対象事業者・罰則を法令と政府資料で解説【2026年】";
const DESCRIPTION =
  "能動的サイバー防御は、重大なサイバー攻撃を未然に防ぎ、被害の拡大を抑えるための国の取り組みです。2026年10月1日に施行された届出・報告の義務、2027年に始まる通信情報の利用、無害化措置、罰則を法令の条文と政府資料で整理しました。";
const URL = "/knowledge/active-cyber-defense/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "overview", label: "3つの柱と施行時期" },
  { id: "background", label: "制度ができた背景" },
  { id: "duty", label: "基幹インフラ事業者の届出と報告の義務" },
  { id: "incident", label: "報告が必要な事象の例" },
  { id: "neutralize", label: "アクセス・無害化措置の仕組み" },
  { id: "privacy", label: "通信情報の利用と通信の秘密" },
  { id: "penalty", label: "罰則" },
  { id: "company", label: "対象外の企業とエンジニアへの影響" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "能動的サイバー防御とは簡単に言うと何ですか？",
    a: "重大なサイバー攻撃を受ける前に兆候を把握し、被害を防ぐ国の取り組みです。官民の情報共有、通信情報の分析、攻撃元のサーバーを止める措置の3つで構成されます。",
  },
  {
    q: "能動的サイバー防御はいつから始まりましたか？",
    a: "官民連携の強化と無害化措置は2026年10月1日に施行されました。通信情報の利用は、2027年11月までに始まる予定です。",
  },
  {
    q: "対象になる企業はどこですか？",
    a: "届出と報告の義務があるのは、電気・ガス・水道・通信・金融など15分野の基幹インフラ事業者で、政府資料では258事業者です。",
  },
  {
    q: "個人のメールやSNSの内容は見られますか？",
    a: "法律では、分析の対象はIPアドレスや指令情報など、意思疎通の本質的な内容ではない機械的情報に限られます。取得した情報は自動的に選別し、それ以外は直ちに消去すると定められています。通信情報の利用は、2026年12月29日時点で始まっていません。",
  },
  {
    q: "民間企業が攻撃元に反撃してもよいのですか？",
    a: "この法律は、民間企業による反撃を認めるものではありません。無害化措置を行うのは、指名された警察官と、命令を受けた自衛隊の部隊などです。",
  },
];

export default function ActiveCyberDefensePage() {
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
          { name: "能動的サイバー防御とは" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">能動的サイバー防御とは？制度の内容・対象事業者・罰則を法令と政府資料で解説</h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年12月29日 | 公式資料の確認日: 2026年12月29日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】能動的サイバー防御とは</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>能動的サイバー防御とは、国や基幹インフラへの重大なサイバー攻撃を未然に防ぎ、被害の拡大を抑えるために、国が攻撃の兆候を把握し、必要に応じて攻撃元のサーバーを無害化する取り組みです。官民連携と無害化措置は2026年10月1日に施行されました。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・根拠は「サイバー対処能力強化法」と、警察官職務執行法や自衛隊法などを改める「整備法」の2つです</li>
              <li>・届出とインシデント報告の義務があるのは、15分野・258の基幹インフラ事業者です。一般の企業や個人に報告義務はありません</li>
              <li>・通信情報の利用は未施行で、政府資料では2027年（令和9年）11月までに始まる予定です</li>
            </ul>
          </div>
        </section>

          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、法令の条文と、内閣府・国家サイバー統括室の公表資料を2026年12月29日に確認して作成しました。個別の義務の有無や手続きは、所管省庁の案内をご確認ください。
          </p>

        <DataNote
          surveyedAt="2026年12月29日"
          sources={[
            "e-Gov法令検索（強化法・施行令・報告等に関する命令）",
            "内閣府「サイバー安全保障」の説明資料（令和8年9月・10月）",
            "施行期日を定める政令（令和8年政令第46号）",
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

        <section id="overview" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3つの柱と施行時期</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            政府は、制度を「官民連携の強化」「通信情報の利用」「アクセス・無害化措置」の3つに分けて説明しています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">柱</th><th className="border border-slate-200 px-3 py-2 text-left">主な内容</th><th className="border border-slate-200 px-3 py-2 text-left">根拠</th><th className="border border-slate-200 px-3 py-2 text-left">施行</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">官民連携の強化</td><td className="border border-slate-200 px-3 py-2">基幹インフラ事業者の届出とインシデント報告、情報共有のための協議会</td><td className="border border-slate-200 px-3 py-2">強化法</td><td className="border border-slate-200 px-3 py-2">2026年10月1日</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">通信情報の利用</td><td className="border border-slate-200 px-3 py-2">攻撃に関係する通信の情報を国が取得し、分析する</td><td className="border border-slate-200 px-3 py-2">強化法</td><td className="border border-slate-200 px-3 py-2">2027年11月まで（政令で定める日）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">アクセス・無害化措置</td><td className="border border-slate-200 px-3 py-2">攻撃に使われるサーバーに対し、警察・自衛隊が攻撃用プログラムの停止などを行う</td><td className="border border-slate-200 px-3 py-2">整備法</td><td className="border border-slate-200 px-3 py-2">2026年10月1日</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">内閣府・国家サイバー統括室の説明資料（令和8年10月）と施行期日政令（令和8年政令第46号）をもとに当サイトが整理しました。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            強化法の正式名称は「重要電子計算機に対する不正な行為による被害の防止に関する法律」（令和7年法律第42号）です。2025年5月16日に成立し、同月23日に公布されました。
          </p>
        </section>

        <section id="background" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">制度ができた背景</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            政府の説明資料は、2024年中に観測したサイバー攻撃関連の通信の99％以上が海外から発信されていたとしています。情報通信研究機構（NICT）が観測した攻撃関連の通信は2024年に6,862億パケットで、1つのIPアドレスあたり約13秒に1回の攻撃の試みに相当します。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            2022年12月に閣議決定された国家安全保障戦略が、サイバー安全保障の対応能力を欧米主要国と同等以上に高める目標を掲げ、有識者会議の提言を経て法律になりました。説明資料は、海外の例として米国・カナダなどの無害化措置を挙げています。
          </p>
        </section>

        <section id="duty" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">基幹インフラ事業者の届出と報告の義務</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            義務の対象は、電気・ガス・水道・鉄道・航空・通信・金融など15分野の「特別社会基盤事業者」です。政府資料では258事業者とされています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">義務</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">期限</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">届出（法第4条）</td><td className="border border-slate-200 px-3 py-2">特定重要電子計算機の製品名・製造者名などを、事業を所管する大臣に届け出る</td><td className="border border-slate-200 px-3 py-2">導入した日から4か月以内。2026年10月1日の時点で導入済みのものは施行から6か月以内（2027年3月末まで）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">変更の届出</td><td className="border border-slate-200 px-3 py-2">届け出た事項に変更があった場合に届け出る</td><td className="border border-slate-200 px-3 py-2">変更の日から4か月以内</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">インシデント報告（法第5条）</td><td className="border border-slate-200 px-3 py-2">不正アクセスなどの被害や、その原因となり得る事象を、所管大臣と内閣総理大臣に報告する</td><td className="border border-slate-200 px-3 py-2">認知した後、速やかに。加えて、認知した日から30日以内に改めて報告する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：強化法第4条・第5条・附則第4条、報告等に関する命令（令和8年内閣府・総務省等令第4号）第2条〜第4条。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            「特定重要電子計算機」は、基幹サービスを支える重要設備の本体だけではありません。重要設備につながるルーターやファイアウォール、認証情報やネットワーク構成図を保存するサーバー、アクセス制御を担うサーバーなども、命令で定める条件に当たれば含まれます。
          </p>
        </section>

        <section id="incident" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">報告が必要な事象の例</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            命令の第4条は、実際の被害に加えて、被害の原因となり得る事象も報告の対象にしています。重要設備の本体などの場合、主な事象は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>不正な指令を与えるプログラムやデータ（マルウェアなど）を受信させる行為があった</li>
            <li>他人のIDやパスワードを使った不正な入力があった</li>
            <li>認証を回避する情報や指令の入力があった</li>
            <li>不正アクセスに使う目的で、IDやパスワードが取得された</li>
            <li>上記の事象の痕跡が記録されていた</li>
          </ul>
          <p className="text-xs text-slate-500 mt-2 mb-4">当サイトが条文を短くまとめたものです。対象となる機器の区分によって、報告する事象の範囲と例外が異なります。正確な条件は、命令と内閣府の制度解説をご確認ください。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            社内で最初に対応する組織の役割は<Link href="/knowledge/csirt/" className="text-blue-600 hover:underline">CSIRTとは</Link>で説明しています。
          </p>
        </section>

        <section id="neutralize" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">アクセス・無害化措置の仕組み</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            無害化措置は、攻撃に使われているサーバーなどに通信回線を通じて接続し、攻撃用プログラムの停止や削除などを行うものです。民間企業が攻撃元に反撃することを認める制度ではありません。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">項目</th><th className="border border-slate-200 px-3 py-2 text-left">警察</th><th className="border border-slate-200 px-3 py-2 text-left">自衛隊</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">根拠</td><td className="border border-slate-200 px-3 py-2">警察官職務執行法 第6条の2</td><td className="border border-slate-200 px-3 py-2">自衛隊法 第81条の3・第91条の3・第95条の4</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">実施する人</td><td className="border border-slate-200 px-3 py-2">警察庁長官が指名した警察官</td><td className="border border-slate-200 px-3 py-2">内閣総理大臣の命令を受けた部隊など</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">主な条件</td><td className="border border-slate-200 px-3 py-2">放置すると重大な危害が発生するおそれがあり、緊急の必要がある</td><td className="border border-slate-200 px-3 py-2">国外の者による、特に高度で組織的・計画的な攻撃で、自衛隊が対処する特別の必要がある</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">事前の承認</td><td className="border border-slate-200 px-3 py-2">サイバー通信情報監理委員会</td><td className="border border-slate-200 px-3 py-2">サイバー通信情報監理委員会</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">国外のサーバーの場合</td><td className="border border-slate-200 px-3 py-2">外務大臣と事前に協議する</td><td className="border border-slate-200 px-3 py-2">外務大臣と事前に協議する</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">内閣府・国家サイバー統括室の説明資料をもとに当サイトが整理しました。自衛隊には、自衛隊や在日米軍のコンピューターを警護する場合の権限もあります。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            委員会の承認を得る時間がない特別な事情がある場合は、措置の後に速やかに通知する例外があります。
          </p>
        </section>

        <section id="privacy" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通信情報の利用と通信の秘密</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通信情報の利用では、国が通信事業者の設備などから情報を取得します。事業者との協定（同意）による方法と、委員会の承認を受けて同意なしに取得する方法があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>対象：国外から国外、国外から国内、国内から国外の通信のうち、サイバー攻撃に関係するもの</li>
            <li>分析する情報：IPアドレスや指令情報など、意思疎通の本質的な内容ではない「機械的情報」</li>
            <li>選別：人が見ない自動的な方法で必要な情報を選び、それ以外は直ちに消去する</li>
            <li>監督：独立した機関である「サイバー通信情報監理委員会」が、事前の審査と継続的な検査を行い、国会に報告する</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            強化法第2条の2は、目的を達成するために必要な最小限度で権限を行使し、通信の秘密など国民の権利と自由を不当に制限してはならないと定めています。この条文は、衆議院での修正で加えられました。
          </p>
        </section>

        <section id="penalty" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">罰則</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr><th className="border border-slate-200 px-3 py-2 text-left">対象</th><th className="border border-slate-200 px-3 py-2 text-left">内容</th><th className="border border-slate-200 px-3 py-2 text-left">罰則</th></tr>
              </thead>
              <tbody>
                <tr><td className="border border-slate-200 px-3 py-2">基幹インフラ事業者</td><td className="border border-slate-200 px-3 py-2">届出・報告の違反について是正命令を受け、その命令に違反した</td><td className="border border-slate-200 px-3 py-2">200万円以下の罰金（第83条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">基幹インフラ事業者</td><td className="border border-slate-200 px-3 py-2">求められた報告・資料を提出しない、または虚偽の内容を提出した</td><td className="border border-slate-200 px-3 py-2">30万円以下の罰金（第84条）</td></tr>
                <tr><td className="border border-slate-200 px-3 py-2">行政職員・協議会の関係者など</td><td className="border border-slate-200 px-3 py-2">秘密を漏らした、または盗用した</td><td className="border border-slate-200 px-3 py-2">2年以下の拘禁刑または100万円以下の罰金（第82条）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2 mb-4">出典：強化法第82条〜第84条。通信情報の不正な利用などへの罰則（第79条〜第81条）は、通信情報の利用と同時に施行されます。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            届出や報告をしなかった場合に、すぐ罰金が科されるわけではありません。所管大臣の是正命令があり、それに違反した場合に罰則の対象になります。
          </p>
        </section>

        <section id="company" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">対象外の企業とエンジニアへの影響</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            258事業者以外の企業に、この法律による届出や報告の義務はありません。ただし、次のような形で関わる可能性があります。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 space-y-1 mb-4">
            <li>機器やソフトウェアの供給者：製品に脆弱性が見つかった場合、国から情報の提供や、必要な措置の要請を受けることがあります（法第42条）</li>
            <li>システムの保守・運用の委託先：基幹インフラ事業者から、使用製品の情報や異常の連絡を求められることが考えられます</li>
            <li>協議会：情報システムのベンダーなども、同意のうえで構成員になれます（法第45条）</li>
          </ul>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの実務では、機器の一覧と構成図の整備、ログの保存、異常を見つけたときの連絡手順が、届出と報告を支える作業になります。取引先から求められる確認の内容は<Link href="/knowledge/security-check-sheet/" className="text-blue-600 hover:underline">セキュリティチェックシートとは</Link>、職種の仕事は<Link href="/knowledge/security-consultant/" className="text-blue-600 hover:underline">セキュリティコンサルタントとは</Link>をご覧ください。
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年12月29日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>e-Gov法令検索「重要電子計算機に対する不正な行為による被害の防止に関する法律」：<a href="https://laws.e-gov.go.jp/law/507AC0000000042" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/507AC0000000042</a></li>
            <li>e-Gov法令検索「同法施行令」：<a href="https://laws.e-gov.go.jp/law/508CO0000000047" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/508CO0000000047</a></li>
            <li>e-Gov法令検索「特定侵害事象等の報告等に関する命令」：<a href="https://laws.e-gov.go.jp/law/508M60000F5A004" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://laws.e-gov.go.jp/law/508M60000F5A004</a></li>
            <li>内閣府「サイバー安全保障」：<a href="https://www.cao.go.jp/cybersecurity/index.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/cybersecurity/index.html</a></li>
            <li>内閣府「サイバー対処能力強化法及び同整備法について」（令和8年10月）：<a href="https://www.cao.go.jp/cybersecurity/pdf/setsumei.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/cybersecurity/pdf/setsumei.pdf</a></li>
            <li>内閣府「サイバー対処能力強化法等の施行について」（2026年9月）：<a href="https://www.cao.go.jp/cybersecurity/pdf/sekousetsumei.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/cybersecurity/pdf/sekousetsumei.pdf</a></li>
            <li>内閣府「施行期日を定める政令」：<a href="https://www.cao.go.jp/cybersecurity/pdf/sekoukijitsu.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/cybersecurity/pdf/sekoukijitsu.pdf</a></li>
            <li>内閣府「報告等に関する制度の解説」：<a href="https://www.cao.go.jp/cybersecurity/pdf/cyber_kaisetsu_202610.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">https://www.cao.go.jp/cybersecurity/pdf/cyber_kaisetsu_202610.pdf</a></li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "CSIRTとは", href: "/knowledge/csirt/" },
              { name: "クラウドセキュリティとは", href: "/knowledge/cloud-security/" },
              { name: "セキュリティ企業の一覧", href: "/knowledge/security-companies/" },
              { name: "AIセキュリティとは", href: "/knowledge/ai-security/" },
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
