import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import DataNote from "@/components/DataNote";

const TITLE = "Web面接の対策｜Zoom・Teams・Meetの通信速度と環境を比較【2026年】";
const DESCRIPTION =
  "Web面接の対策として、Zoom・Teams・Google Meetの公式ヘルプから推奨帯域と動作環境を1つの表にまとめました。1対1のHD映像では上り下り1.7Mbps以上が3サービス共通の目安です（当サイト集計）。画面共有の準備、通信トラブルへの備え、録画の扱いもご説明します。";
const URL = "/knowledge/web-interview/";

export const metadata: Metadata = {
  alternates: { canonical: URL },
  title: TITLE,
  description: DESCRIPTION,
};

const toc = [
  { id: "bandwidth", label: "面接に必要な通信速度の目安（当サイト集計）" },
  { id: "requirements", label: "3サービスの動作環境（当サイト調べ）" },
  { id: "network", label: "通信環境の整え方：Wi-Fi・VPN・勤務先の回線" },
  { id: "screen-share", label: "コーディング面接・画面共有の準備" },
  { id: "trouble", label: "面接中のトラブルへの備え（当サイトの整理）" },
  { id: "privacy", label: "録画・本人確認・質問の内容について" },
  { id: "data", label: "企業と家庭のオンライン環境に関する統計" },
  { id: "checklist", label: "前日までの確認項目（当サイトの整理）" },
  { id: "related", label: "面接対策の詳しい情報" },
  { id: "faq", label: "よくある質問" },
  { id: "sources", label: "出典一覧" },
];

const faqs = [
  {
    q: "Web面接には、どのくらいの通信速度が必要ですか？",
    a: "Zoom・Microsoft Teams・Google Meetの公式ヘルプに掲載された推奨値を当サイトで比べたところ、1対1のHD映像（720p程度）では、3サービスのうち最も大きい値がGoogle Meetの上り・下り各1.7Mbpsでした。面接官が複数いる場合は上り2.6Mbps・下り4.0Mbps、フルHD（1080p）では上り・下り各4.0Mbpsが、3サービスの推奨値をいずれも満たす水準です。これはアプリが使う帯域の目安で、回線の速度測定の結果とは一致しない場合があります。余裕をもった環境をご用意ください。",
  },
  {
    q: "スマートフォンでWeb面接を受けても問題ありませんか？",
    a: "3サービスとも、スマートフォンでの利用について公式に記載があります。Zoomはモバイルの Safari・Chrome・Firefox の現行と過去2バージョンをサポート対象とし、Google Meetのアプリは Android 5.0以降と iOS 17以降に対応し、Microsoft Teamsのモバイルアプリは Android の最新4つのメジャーバージョンと iOS の最新2つのメジャーバージョンをサポート対象としています。ただし、Teams の Web版はモバイルブラウザーではサポートされていません。資料や画面の共有を伴う面接は、パソコンで受けるほうが操作しやすいと当サイトでは考えています。企業から端末の指定がある場合は、その案内に従ってください。",
  },
  {
    q: "Web面接を録画されることはありますか？録画はどのように扱われますか？",
    a: "録画するかどうかは企業の運用によります。個人情報保護委員会のガイドライン（通則編）は、本人が判別できる映像情報や、特定の個人を識別できる音声録音情報を個人情報の例に挙げています。個人情報保護法第21条第1項は、個人情報を取得した事業者に、利用目的をあらかじめ公表している場合を除き、速やかに本人に通知するか公表するよう求めています。録画の有無や利用目的が気になる場合は、面接の前に企業の担当者にお尋ねいただくか、企業の採用ページのプライバシーポリシーをご確認ください。",
  },
  {
    q: "面接の途中で回線が切れたら、どうすればよいですか？",
    a: "まず同じ会議のURLから入り直し、つながらない場合は事前に確認しておいた連絡先（電話番号やメールアドレス）に状況を伝えます。Google Meetは、ブラウザが対応していない場合に、主催者が提供している電話番号とPINでダイヤルインできると案内しています。Microsoft Teamsは帯域が不足すると映像より音声の品質を優先すると説明しており、映像が乱れる場合はカメラを一時的に止める方法もあります。",
  },
  {
    q: "勤務先のパソコンや社内ネットワークから受けてもよいですか？",
    a: "当サイトでは、私物の端末とご自宅などの回線で受けることをおすすめしています。Microsoft は、VPN は一般にリアルタイムの音声・映像を想定して設計されておらず、UDP に対応しないものもあると説明しています。Google Meet も、UDP がブロックされると TCP が使われ、会議の品質が全体的に低下する可能性があるとしています。勤務先の端末やネットワークは管理者の設定に左右されるうえ、私的な利用が社内規程で制限されている場合もあります。",
  },
  {
    q: "部屋の様子が映ることや、面接での質問の内容が気になります。",
    a: "厚生労働省は「公正な採用選考の基本」で、住宅状況や生活環境・家庭環境など本人に責任のない事項や、宗教・支持政党など思想・信条にかかわる事項を、面接で尋ねるなどして把握することは就職差別につながるおそれがあるとしています。これはオンラインの面接でも同じです。背景の映り込みが気になる場合は、壁を背にする、利用するサービスの背景を変更する機能を使うなどの方法があります。企業から背景について案内がある場合は、それに従ってください。",
  },
];

const bandwidthRows = [
  {
    scene: "1対1・HD映像（720p程度）",
    zoom: "1.2 / 1.2 Mbps（720p HD）",
    teams: "1.5 / 1.5 Mbps（推奨値。最大1080p）",
    meet: "最大 1.7 / 1.7 Mbps（720p）",
    guide: "上り・下りとも 1.7 Mbps 以上",
  },
  {
    scene: "1対1・フルHD映像（1080p）",
    zoom: "3.8 / 3.0 Mbps（1080p HD）",
    teams: "4.0 / 4.0 Mbps（最高性能の値）",
    meet: "最大 3.6 / 3.6 Mbps（1080p）",
    guide: "上り・下りとも 4.0 Mbps 以上",
  },
  {
    scene: "面接官が複数（グループ通話）",
    zoom: "2.6 / 1.8 Mbps（720p HD）",
    teams: "2.5 / 4.0 Mbps（会議の推奨値）",
    meet: "250 Kbps 以上（送信解像度による）/ 最大 4.0 Mbps",
    guide: "上り 2.6 Mbps・下り 4.0 Mbps 以上",
  },
  {
    scene: "画面共有",
    zoom: "50〜75 kbps（共有のみ）、50〜150 kbps（ビデオのサムネイル付き）",
    teams: "1.5 / 1.5 Mbps（1対1の推奨値）、2.5 / 2.5 Mbps（会議の推奨値）",
    meet: "参加者あたりの値の記載なし",
    guide: "参考：上り・下りとも 2.5 Mbps（Teams の会議の推奨値）",
  },
  {
    scene: "音声のみ",
    zoom: "60〜80 kbps（VoIP）",
    teams: "58 / 58 kbps（推奨値）",
    meet: "100 / 100 Kbps",
    guide: "上り・下りとも 100 kbps 以上",
  },
];

const requirementRows = [
  {
    item: "パソコンのOS",
    zoom: "Windows 11・10（Sモードは非対応）、macOS 10.15以降、Ubuntu 20.04以降などのLinux",
    teams: "Windows 10（10.0.19041）以降、macOSの最新3バージョン。LinuxはWeb版またはPWAで利用",
    meet: "macOS・Windows・ChromeOS・Debian系Linuxの最新版と、その2つ前までのメジャーリリース",
  },
  {
    item: "ブラウザ",
    zoom: "Chrome・Firefox・Edge・Safariの現行と過去2バージョン",
    teams: "Edge・Chrome・Firefoxの最新3バージョン、Safariの最新2バージョン。サードパーティCookieの許可が必要",
    meet: "Chrome・Firefox・Edge・Safariの最新バージョンを推奨",
  },
  {
    item: "プロセッサ・メモリ（最小）",
    zoom: "デュアルコア2GHz以上・4GB（推奨はクアッドコア2.5GHz以上・16GB）",
    teams: "Windows：1.1GHz以上・2コア・4.0GB、macOS：デュアルコア・4.0GB",
    meet: "デュアルコア・2GB",
  },
  {
    item: "スマートフォン・タブレット",
    zoom: "モバイルのSafari・Chrome・Firefoxの現行と過去2バージョン",
    teams: "Androidの最新4メジャーバージョン、iOSの最新2メジャーバージョン。Web版はモバイルブラウザー非対応",
    meet: "アプリはAndroid 5.0以降・iOS 17以降",
  },
  {
    item: "その他の記載",
    zoom: "デュアルコア・シングルコアのノートパソコンでは、画面共有時のフレームレートが約5fpsに下がる",
    teams: "標準的なノートパソコンのカメラ・マイク・スピーカー（Windows）",
    meet: "Googleアカウントが必要。Workspaceの会議は組織外の人もリンクから参加可能",
  },
];

const checkRows = [
  { when: "面接の案内を受けたとき", item: "利用するサービス、会議URL、開始時刻、トラブル時の連絡先（電話番号・メールアドレス）、録画の有無の案内" },
  { when: "前日まで", item: "アプリの更新、ブラウザの更新、カメラ・マイクの使用許可（macOSでは画面収録の許可も）、回線の速度測定（上りの値も確認）" },
  { when: "前日まで（画面共有がある場合）", item: "共有するウィンドウやタブの準備、通知の停止、共有しない資料・業務の画面を閉じる" },
  { when: "当日の開始前", item: "ほかの機器・アプリの通信を止める、電源につなぐ、開始の数分前に入室できるよう準備する" },
  { when: "面接中に不具合が出たとき", item: "入り直す → カメラを止めて音声だけにする → 連絡先に連絡する、の順に対応" },
];

const th = "border border-slate-200 px-3 py-2 text-left";
const td = "border border-slate-200 px-3 py-2";

export default function WebInterviewPage() {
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
          { name: "Web面接の対策" },
        ]}
      />

      <article className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
          Web面接の対策｜Zoom・Teams・Meetの通信速度と環境を比較
        </h1>
        <p className="text-slate-500 text-sm mb-6">最終更新: 2026年11月30日 | 公式資料の確認日: 2026年11月30日</p>

        <section className="max-w-3xl mx-auto px-4 pt-2 pb-4">
          <div className="bg-petrol-soft border-l-4 border-petrol-deep rounded-r-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">【直答】Web面接の前に準備すること</h2>
            <p className="text-sm leading-7 text-slate-700 mb-3">
              <strong>Web面接の対策は、回線・端末・ツールの操作を事前に確かめておくことが中心です。1対1のHD映像であれば、上り・下りとも1.7Mbps以上が、Zoom・Microsoft Teams・Google Meetの推奨値をいずれも満たす目安です（当サイト集計）。</strong>
            </p>
            <ul className="text-sm leading-7 text-slate-700 space-y-1.5">
              <li>・通信速度：面接官が複数の場合は上り2.6Mbps・下り4.0Mbps、フルHDでは上り・下り各4.0Mbpsが、3サービスの推奨値のうち最も大きい値です。上りの速度も確認します</li>
              <li>・動作環境：3サービスとも、OSとブラウザは新しいバージョンに限ってサポートしています。前日までにアプリとブラウザを更新し、カメラ・マイクの使用を許可しておきます</li>
              <li>・回線の選び方：Microsoft と Google は、VPN や UDP の制限が通話品質を下げる場合があると説明しています。当サイトでは、勤務先の端末・回線ではなく、私物の端末とご自宅などの回線をおすすめしています</li>
              <li>・画面共有：コーディング面接などでは、共有するウィンドウを決め、通知を止め、業務の画面を閉じておきます</li>
              <li>・質問と録画：オンラインでも、本人に責任のない事項や思想・信条を尋ねることは公正な採用選考に反するおそれがあります（厚生労働省）。本人が判別できる録画・録音は個人情報にあたります（個人情報保護委員会）</li>
            </ul>
          </div>
        </section>

        <p className="text-slate-600 leading-relaxed mb-4">
          在職中に転職活動をするエンジニアの方にとって、Web面接は勤務の前後や休憩時間に組み込みやすい選考の形です。一方で、映像や音声が途切れる、画面共有がうまくいかないといった不具合は、面接の内容とは別のところで評価に影響しかねません。本記事では、Zoom・Microsoft Teams・Google Meet の公式ヘルプに掲載されている推奨帯域と動作環境を当サイトで1つの表にそろえ、面接で必要な通信速度の目安を示しました。あわせて、画面共有を伴う面接の準備、トラブルへの備え、録画や質問の内容に関する公的なルールをご説明します。面接で話す内容そのものの対策は、<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接の対策</Link>や<Link href="/knowledge/behavioral/" className="text-blue-600 hover:underline">行動面接（STAR法）の対策</Link>をご覧ください。
        </p>

        <DataNote
          surveyedAt="2026年11月30日"
          sources={["Zoom「Zoom system requirements: Windows, macOS, Linux」", "Microsoft Learn「Prepare your organization's network for Microsoft Teams」「Teams クライアントのシステム要件」", "Google「Meet の会議とライブ配信用にネットワークを準備する」「Google Meet の使用要件」", "総務省「令和7年通信利用動向調査」", "厚生労働省「公正な採用選考の基本」", "個人情報保護委員会 ガイドライン（通則編）・Q&A"]}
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

        <section id="bandwidth" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接に必要な通信速度の目安（当サイト集計）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            面接でどのサービスが使われるかは、企業によって異なります。そこで、3サービスの公式ヘルプに掲載されている推奨帯域を、面接で想定される場面ごとに当サイトで並べ、いずれのサービスでも推奨値を満たす水準を「当サイトの目安」としてまとめました。値は「上り（送信）/ 下り（受信）」の順です。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>面接の場面</th>
                  <th className={th}>Zoom</th>
                  <th className={th}>Microsoft Teams</th>
                  <th className={th}>Google Meet</th>
                  <th className={th}>当サイトの目安</th>
                </tr>
              </thead>
              <tbody>
                {bandwidthRows.map((r) => (
                  <tr key={r.scene}>
                    <td className={`${td} font-medium`}>{r.scene}</td>
                    <td className={td}>{r.zoom}</td>
                    <td className={td}>{r.teams}</td>
                    <td className={td}>{r.meet}</td>
                    <td className={`${td} font-medium`}>{r.guide}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Zoom「Zoom system requirements: Windows, macOS, Linux」Bandwidth requirements（Zoom Meetings and Zoom Webinars の推奨帯域）、Microsoft Learn「Prepare your organization&apos;s network for Microsoft Teams」Bandwidth requirements（エンドポイントあたりの値。Minimum・Recommended・Best performance のうち、特記のないものは Recommended）、Google Workspace 管理者ヘルプ「Meet の会議とライブ配信用にネットワークを準備する」ステップ4（小規模な組織や個人での参加者1人あたりの帯域幅）。いずれも2026年11月30日確認。集計方法：場面ごとに3サービスの値を上り・下り別に比べ、最も大きい値を「当サイトの目安」としました（当サイト実施）。Google Meet のライブ配信向けの画面共有の値は、用途が異なるため採用していません。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            1対1のHD映像で最も大きい値はGoogle Meetの上り・下り各1.7Mbpsで、Zoom（1.2Mbps）とTeams（1.5Mbps）はこれを下回っていました。面接官が複数の場合は、上りはZoomの2.6Mbps、下りはTeamsとGoogle Meetの4.0Mbpsが最大です。画面共有の値は、Zoomでは数十〜150kbps程度と小さく、Teamsでは映像と同じ水準の値が別に示されているなど、サービスによって示し方が異なります。
          </p>
          <p className="text-slate-600 leading-relaxed mb-4">
            なお、これらはアプリが使う帯域の目安です。3サービスとも、回線の状況に応じて画質を自動的に調整すると説明しており、Microsoft は、帯域が不足するとTeamsは映像より音声の品質を優先するとしています。速度測定の結果は時間帯や同じ回線を使うほかの機器によって変わるため、当サイトでは、面接を受ける時間帯に近い時刻に上り・下りの両方を測定し、目安を十分に上回っているかを確かめることをおすすめします。
          </p>
          <p className="text-xs text-slate-500">本表は各社の公式ヘルプの記載を当サイトで整理したもので、各社の記載は変更される場合があります。ご利用前に、各社の公式サイトにて最新情報をご確認ください。</p>
        </section>

        <section id="requirements" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">3サービスの動作環境（当サイト調べ）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            通信速度とあわせて、端末のOS・ブラウザ・性能が各サービスの要件を満たしているかを確かめておく必要があります。3サービスの公式ヘルプに掲載されているシステム要件を、当サイトで同じ項目にそろえました。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>項目</th>
                  <th className={th}>Zoom</th>
                  <th className={th}>Microsoft Teams</th>
                  <th className={th}>Google Meet</th>
                </tr>
              </thead>
              <tbody>
                {requirementRows.map((r) => (
                  <tr key={r.item}>
                    <td className={`${td} font-medium`}>{r.item}</td>
                    <td className={td}>{r.zoom}</td>
                    <td className={td}>{r.teams}</td>
                    <td className={td}>{r.meet}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">出典：Zoom「Zoom system requirements: Windows, macOS, Linux」、Microsoft Learn「Teams クライアントのシステム要件」（2026年7月16日更新）、Google Meet ヘルプ「Google Meet の使用要件」。いずれも2026年11月30日確認。表の整理は当サイトによるものです。</p>
          <p className="text-slate-600 leading-relaxed mt-4 mb-4">
            3サービスとも、OSやブラウザは「最新とその2つ前まで」「最新3バージョン」のように、新しいバージョンに限ってサポートしています。長く更新していないパソコンやブラウザを使う場合は、面接の前日までに更新しておくと安心です。
          </p>
          <p className="text-slate-600 leading-relaxed">
            性能の面では、Zoom がデュアルコアとシングルコアのノートパソコンでは画面共有時のフレームレートが約5fpsに下がるとし、画面共有にはクアッドコア以上を推奨している点が、コーディング面接を控える方には参考になります。Google Meet も、最小要件のデュアルコア・2GBは会議への参加や動画以外のコンテンツの表示を想定したもので、高品質の映像や会議中のマルチタスクには第10世代 Intel i3・i5・i7（特に Ice Lake 以降）や AMD Ryzen 3000 シリーズ以降を推奨しています。
          </p>
        </section>

        <section id="network" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">通信環境の整え方：Wi-Fi・VPN・勤務先の回線</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            Microsoft と Google は、組織の管理者向けに、会議の品質を保つためのネットワークの条件を公開しています。個人で面接を受ける場合にも参考になる記載は次のとおりです。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>Wi-Fi は5GHz帯</strong>：Google は、可能であれば5GHzの無線周波数帯のネットワークを使うことを推奨し、2.4GHz帯は使用頻度が高く、重複せずに使えるチャネルが3つしかないためノイズや電波干渉が発生しやすいとしています。Microsoft も、5GHz帯のほうがリアルタイムのメディアに適しているとしています</li>
            <li><strong>VPN を経由しない</strong>：Microsoft は、VPN は一般にリアルタイムのメディアを想定して設計・設定されておらず、Teams に必要な UDP に対応しない VPN もあるとして、Teams の通信を VPN から外す構成を推奨しています</li>
            <li><strong>UDP が通ること</strong>：Google Meet は音声と映像に UDP のポート3478と19302〜19309を使い、UDP がブロックされている場合は TCP が使われるため、会議の品質が全体的に低下する可能性があるとしています。Teams も UDP のポート3478〜3481を優先して使うと説明しています</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：Google Workspace 管理者ヘルプ「Meet の会議とライブ配信用にネットワークを準備する」（ステップ1、Wi-Fi の使用）、Microsoft Learn「Prepare your organization&apos;s network for Microsoft Teams」（Configure split-tunnel VPN、Optimize WiFi）、同「Teams 用に組織のネットワークを準備する」（ポート使用率が高い）。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            在職中の方は、勤務先のパソコンや社内ネットワーク、会社の VPN からそのまま面接に入ることは避けるよう、当サイトではおすすめしています。勤務先の環境は管理者の設定（ポートの制限やプロキシ、VPN の構成など）に左右され、上記のような条件を個人で変えることはできないためです。また、勤務先の端末の私的な利用が社内規程で制限されている場合もあります。転職活動が勤務先に知られないための注意点は、<Link href="/knowledge/job-site-privacy/" className="text-blue-600 hover:underline">転職活動は会社にバレる？</Link>でご説明しています。
          </p>
          <p className="text-slate-600 leading-relaxed">
            ご自宅で Wi-Fi が不安定な場合は、有線 LAN への切り替えや、ルーターの近くに移動する方法があります。スマートフォンのテザリングなどモバイル回線を使う場合も、事前に面接と同じ時間帯に速度を測っておくと、当日の状況を予測しやすくなります。
          </p>
        </section>

        <section id="screen-share" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">コーディング面接・画面共有の準備</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            エンジニアの選考では、オンラインでコードを書く、ポートフォリオや設計図を画面共有で説明するといった場面があります。課題の内容への備えは<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link>で扱っているため、ここでは画面共有の操作面に絞ってご説明します。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>共有する範囲を選ぶ</strong>：Google Meet は、タブ、特定のウィンドウ、画面全体のいずれかを選んで共有でき、会議のウィンドウではなく新しいウィンドウや特定のタブを共有すると、画面共有がスムーズになり、画面が合わせ鏡のように表示される事象を避けられるとしています</li>
            <li><strong>macOS の許可設定</strong>：Google Meet のヘルプは、macOS Sequoia では画面共有や録画を初めて行うときに許可を求めるダイアログが表示され、見逃した場合はシステム設定で Chrome に画面収録の許可を与える必要があると案内しています。面接の前日までに一度共有を試しておくと、当日の操作で慌てずに済みます</li>
            <li><strong>共有中もカメラの映像は表示される</strong>：Google Meet は、カメラがオンの場合、画面共有中も自分の映像が参加者に表示されると説明しています</li>
            <li><strong>共有が使えない場合がある</strong>：Google Meet は、管理者や会議の主催者の設定により画面共有が無効になっている場合があるとしています。共有ができないときは、企業の担当者に伝えて指示を仰ぎます</li>
            <li><strong>端末の性能</strong>：前述のとおり、Zoom はデュアルコア以下のノートパソコンでは画面共有時のフレームレートが約5fpsに下がるとしています</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：Google Meet ヘルプ「会議で画面を共有する」、Zoom「Zoom system requirements: Windows, macOS, Linux」（Processor, RAM, and CPU bit requirements の Notes）。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            このほか、当サイトでは、共有の前にチャットやメールの通知を止めること、勤務先の業務に関する画面・資料・ソースコードを閉じておくこと、エディタやターミナルの文字サイズを相手が読める大きさにしておくことをおすすめします。画面全体を共有すると、デスクトップのファイル名や通知も相手に見えるためです。共有した画面で何をどう説明するかは、<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接の対策</Link>や<Link href="/knowledge/portfolio/" className="text-blue-600 hover:underline">ポートフォリオ</Link>の記事をご覧ください。
          </p>
        </section>

        <section id="trouble" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接中のトラブルへの備え（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            事前に準備をしていても、回線や端末の不具合を完全に避けることはできません。各社の公式ヘルプの記載をふまえ、当サイトで対応の順序を整理しました。
          </p>
          <ol className="list-decimal pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>連絡先を事前に控える</strong>：面接の案内を受けた時点で、接続できない場合の連絡先（電話番号・メールアドレス）を確認しておきます。案内に記載がなければ、事前に尋ねておくと安心です</li>
            <li><strong>入り直す</strong>：映像や音声が止まった場合は、いったん退出して同じ会議のURLから入り直します。Google Meet は、パフォーマンスに問題がある場合の対処として、使っていないタブ・ウィンドウ・アプリを閉じる、拡張機能をオフにする、動画の解像度を下げるといった手順を案内しています</li>
            <li><strong>映像を止めて音声を優先する</strong>：Microsoft は、帯域が不足するとTeamsは映像より音声の品質を優先すると説明しています。Google も、帯域が不足する場合は Meet を音声のみにする方法を示しています。映像が乱れて会話が成り立たない場合は、相手に断ったうえでカメラを一時的に止める方法があります</li>
            <li><strong>電話に切り替える</strong>：Google Meet は、ブラウザが対応していない場合に、主催者から提供された電話番号と PIN でダイヤルインできるとしています。ほかのサービスでも、企業の担当者と相談のうえ電話での継続や日程の再調整を検討します</li>
          </ol>
          <p className="text-xs text-slate-500 mb-4">出典：Google Meet ヘルプ「Google Meet の使用要件」（Meet の問題を解決する、ヒント）、Google Workspace 管理者ヘルプ「Meet の会議とライブ配信用にネットワークを準備する」（ステップ4）、Microsoft Learn「Prepare your organization&apos;s network for Microsoft Teams」（Bandwidth requirements）。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            通信の不具合で面接が中断した場合の扱いは企業によって異なります。落ち着いて状況を伝え、企業の指示に従ってください。
          </p>
        </section>

        <section id="privacy" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">録画・本人確認・質問の内容について</h2>
          <h3 className="font-bold text-slate-800 mb-2">録画・録音と個人情報</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            Web面接は、企業の判断で録画されることがあります。個人情報保護委員会の「個人情報の保護に関する法律についてのガイドライン（通則編）」は、個人情報に該当する事例として「本人が判別できる映像情報」と「特定の個人を識別できる音声録音情報」を挙げています。そのため、面接の録画・録音は、氏名などと同じく個人情報として扱われると当サイトでは整理しています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>利用目的の通知・公表</strong>：個人情報保護法第21条第1項は、個人情報を取得した事業者に、あらかじめ利用目的を公表している場合を除き、速やかに利用目的を本人に通知するか公表するよう求めています</li>
            <li><strong>不採用後の取扱い</strong>：個人情報保護委員会の Q&amp;A（Q9-20）は、不採用となった応募者の履歴書の情報について、再応募への対応などのための合理的な期間が経過した後に、利用する必要がなくなったとして利用停止等を請求された場合は、応じる義務があると考えられるとしています。また、法第22条により、事業者は利用する必要がなくなった個人データを遅滞なく消去するよう努めなければならないとされています</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」2-1（個人情報）、2-14（本人に通知）、3-3-5、同「『個人情報の保護に関する法律についてのガイドライン』に関するQ&amp;A」Q9-20。2026年11月30日確認。Q&amp;A の Q9-20 は履歴書を例にした回答で、録画データについての個別の回答ではありません。</p>
          <p className="text-slate-600 leading-relaxed mb-4">
            録画の有無や利用目的が気になる場合は、面接の前に企業の担当者に確認するか、採用ページのプライバシーポリシーをご覧ください。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">本人確認書類の提示を求められた場合</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            企業から、本人確認のために身分証明書をカメラに映すよう求められた場合も、映した書類の情報は個人情報にあたります。どこまで映せばよいか（顔写真と氏名のみか、住所なども含むか）や利用目的が分からない場合は、その場で確認してかまいません。なお、厚生労働省は本籍・出生地の把握を就職差別につながるおそれがある事項として挙げています（次の項目を参照）。
          </p>
          <h3 className="font-bold text-slate-800 mt-8 mb-2">面接で尋ねてはならないとされる事項</h3>
          <p className="text-slate-600 leading-relaxed mb-4">
            厚生労働省は「公正な採用選考の基本」で、採用選考は応募者の基本的人権を尊重し、適性・能力に基づいた基準で行うことを基本とし、次のような事項を面接で尋ねるなどして把握することは就職差別につながるおそれがあるとしています。オンラインの面接でも、この考え方は変わりません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>本人に責任のない事項</strong>：本籍・出生地、家族に関すること（職業、続柄、健康、病歴、地位、学歴、収入、資産など）、住宅状況（間取り、部屋数、住宅の種類、近隣の施設など）、生活環境・家庭環境など</li>
            <li><strong>本来自由であるべき事項（思想・信条にかかわること）</strong>：宗教、支持政党、人生観・生活信条、尊敬する人物、思想、労働組合・学生運動などの社会運動、購読新聞・雑誌・愛読書など</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：厚生労働省「公正な採用選考の基本」（3）採用選考時に配慮すべき事項。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            オンラインの面接では、自宅の部屋の様子がカメラに映ります。厚生労働省が住宅状況や生活環境を把握すべきでない事項に挙げていることから、当サイトでは、部屋の様子は応募者の適性・能力とは関係のない事項にあたると考えています。映り込みが気になる場合は、壁を背にする、各サービスの背景を変更する機能を使うなどの方法があります。企業から背景について案内がある場合は、それに従ってください。
          </p>
        </section>

        <section id="data" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">企業と家庭のオンライン環境に関する統計</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            総務省「令和7年通信利用動向調査」（2026年5月29日公表）から、Web面接の前提となるオンライン環境に関する値を抜き出しました。いずれも Web面接そのものを調べた統計ではありません。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7 mb-4">
            <li><strong>テレワークの導入率</strong>：テレワークを導入している企業の割合は全体で50.1％でした。産業別では情報通信業が92.8％（n=270）で、調査対象の産業のうち最も高い値でした</li>
            <li><strong>家庭の接続回線</strong>：自宅でインターネットに接続している世帯のうち、光回線を利用している割合は60.3％、5G回線は39.1％、携帯電話回線は73.4％でした（複数回答）</li>
          </ul>
          <p className="text-xs text-slate-500 mb-4">出典：総務省「令和7年通信利用動向調査の結果」図表1－14 自宅でのインターネット接続回線の種類（複数回答）、図表3－2 産業別・資本金規模別テレワークの導入状況。2026年11月30日確認。</p>
          <p className="text-slate-600 leading-relaxed">
            情報通信業ではテレワークの導入率が9割を超えています。また、家庭の接続回線は光回線が6割にとどまり、携帯電話回線を使う世帯も多いことから、モバイル回線で面接を受ける場合は、前述の目安に照らして事前に速度を確かめておくことが大切です。
          </p>
        </section>

        <section id="checklist" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">前日までの確認項目（当サイトの整理）</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            ここまでの内容を、確認する時期ごとに当サイトでまとめました。平日の夜や始業前に面接を入れる場合は、前日までに済ませられる確認は前日までに終えておくと、当日の負担を減らせます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className={th}>時期</th>
                  <th className={th}>確認すること</th>
                </tr>
              </thead>
              <tbody>
                {checkRows.map((r) => (
                  <tr key={r.when}>
                    <td className={`${td} font-medium`}>{r.when}</td>
                    <td className={td}>{r.item}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2">表の整理は当サイトによるものです。服装や身だしなみについては、企業の案内がある場合はそれに従ってください。</p>
          <p className="text-slate-600 leading-relaxed mt-4">
            面接の日程を勤務と両立させる方法は<Link href="/knowledge/timeline/" className="text-blue-600 hover:underline">エンジニア転職のスケジュール</Link>で、面接の終わりに尋ねる質問は<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link>でご紹介しています。
          </p>
        </section>

        <section id="related" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-bold text-slate-800 mb-4">面接対策の詳しい情報</h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            本記事は、Web面接をオンラインで受けるための環境とツールの準備に絞ってご説明しました。面接の中身に関する対策は、次の記事でそれぞれ扱っています。
          </p>
          <ul className="list-disc pl-6 text-slate-600 leading-7">
            <li>技術面接で問われるテーマと回答の組み立て方：<Link href="/knowledge/tech-interview/" className="text-blue-600 hover:underline">技術面接の対策</Link></li>
            <li>オンラインでのコーディング課題への備え：<Link href="/knowledge/coding-test/" className="text-blue-600 hover:underline">コーディングテスト対策</Link></li>
            <li>経験を問う質問への答え方：<Link href="/knowledge/behavioral/" className="text-blue-600 hover:underline">行動面接（STAR法）の対策</Link></li>
            <li>面接の最後に尋ねる質問：<Link href="/knowledge/reverse-questions/" className="text-blue-600 hover:underline">面接の逆質問</Link></li>
            <li>選考前の情報交換の場：<Link href="/knowledge/casual-interview/" className="text-blue-600 hover:underline">カジュアル面談の進め方</Link></li>
            <li>英語で行われる面接：<Link href="/knowledge/english-interview/" className="text-blue-600 hover:underline">英語面接の準備</Link></li>
            <li>外資系企業の選考の流れ：<Link href="/knowledge/foreign-interview/" className="text-blue-600 hover:underline">外資系IT企業の面接対策</Link></li>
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
          <h2 className="text-xl font-bold text-slate-800 mb-4">出典一覧（確認日：2026年11月30日）</h2>
          <ul className="text-xs text-slate-600 leading-6 space-y-1 break-all">
            <li>Zoom「Zoom system requirements: Windows, macOS, Linux」：https://support.zoom.com/hc/ja/article?id=zm_kb&amp;sysparm_article=KB0060748</li>
            <li>Microsoft Learn「Prepare your organization&apos;s network for Microsoft Teams」（2026年10月28日更新）：https://learn.microsoft.com/en-us/microsoftteams/prepare-network</li>
            <li>Microsoft Learn「Teams 用に組織のネットワークを準備する」：https://learn.microsoft.com/ja-jp/microsoftteams/prepare-network</li>
            <li>Microsoft Learn「Teams クライアントのシステム要件」（2026年7月16日更新）：https://learn.microsoft.com/ja-jp/microsoftteams/hardware-requirements-for-the-teams-app</li>
            <li>Google Workspace 管理者ヘルプ「Meet の会議とライブ配信用にネットワークを準備する」（2026年8月11日更新）：https://support.google.com/a/answer/1279090?hl=ja</li>
            <li>Google Meet ヘルプ「Google Meet の使用要件」：https://support.google.com/meet/answer/7317473?hl=ja</li>
            <li>Google Meet ヘルプ「会議で画面を共有する」：https://support.google.com/meet/answer/9308856?hl=ja</li>
            <li>総務省「通信利用動向調査」：https://www.soumu.go.jp/johotsusintokei/statistics/statistics05a.html</li>
            <li>総務省「令和7年通信利用動向調査の結果」（2026年5月29日公表）：https://www.soumu.go.jp/johotsusintokei/statistics/data/260529_1.pdf</li>
            <li>厚生労働省「公正な採用選考の基本」：https://www.mhlw.go.jp/www2/topics/topics/saiyo/saiyo1.htm</li>
            <li>個人情報保護委員会「個人情報の保護に関する法律についてのガイドライン（通則編）」：https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/</li>
            <li>個人情報保護委員会「『個人情報の保護に関する法律についてのガイドライン』に関するQ&amp;A」：https://www.ppc.go.jp/personalinfo/faq/APPI_QA/</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-800 mb-4">関連記事</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { name: "技術面接の対策", href: "/knowledge/tech-interview/" },
              { name: "コーディングテスト対策", href: "/knowledge/coding-test/" },
              { name: "面接の逆質問", href: "/knowledge/reverse-questions/" },
              { name: "転職活動は会社にバレる？", href: "/knowledge/job-site-privacy/" },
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
