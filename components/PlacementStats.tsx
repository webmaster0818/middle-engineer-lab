import Link from "next/link";

// 厚生労働省「人材サービス総合サイト」の届出値（令和8年12月1日現在・2026-12-24 に各社の詳細画面で確認）。
// 就職者＝4か月以上の有期＋無期。離職者＝無期雇用で就職した人のうち、就職後6か月以内に離職した人。
type Row = [year: string, placed: number, permanent: number | null, left: number];

const DATA: Record<string, { name: string; permit: string; rows: Row[] }> = {
  axis: {
    name: "アクシスコンサルティング株式会社",
    permit: "13-ユ-010759",
    rows: [["令和2年度", 617, 617, 7], ["令和3年度", 466, 466, 3], ["令和4年度", 537, 537, 5], ["令和5年度", 644, 644, 4], ["令和6年度", 661, 661, 11], ["令和7年度", 653, 653, 7]],
  },
  aidea: {
    name: "AIdea Career株式会社",
    permit: "27-ユ-302290",
    rows: [["令和2年度", 52, 52, 2], ["令和3年度", 124, 124, 7], ["令和4年度", 253, 253, 7], ["令和5年度", 239, 239, 10], ["令和6年度", 355, 355, 15], ["令和7年度", 375, 375, 12]],
  },
  unison: {
    name: "株式会社ユニゾン・テクノロジー",
    permit: "13-ユ-313348",
    rows: [["令和3年度", 113, null, 0], ["令和4年度", 40, null, 1], ["令和5年度", 400, null, 30], ["令和6年度", 600, null, 30]],
  },
  irp: {
    name: "株式会社インディードリクルートパートナーズ",
    permit: "13-ユ-317880",
    rows: [["令和7年度", 87754, 83999, 5144]],
  },
};

const PEERS: { key: string; label: string; href: string; year: string; fee: string }[] = [
  { key: "irp", label: "リクルートエージェントほか", href: "/review/recruit-it/", year: "令和7年度", fee: "32.8％（ソフトウェア開発）" },
  { key: "axis", label: "アクシスコンサルティング", href: "/review/axis-consulting/", year: "令和7年度", fee: "50.3％（情報処理・開発を除く）" },
  { key: "aidea", label: "AIdea Career（旧クラウドリンク）", href: "/review/cloudlink/", year: "令和7年度", fee: "35.0％（ソフトウェア開発）" },
  { key: "unison", label: "ユニゾンキャリア", href: "/review/unison-career/", year: "令和6年度", fee: "登録なし" },
];

const rate = (r: Row) => (r[2] ? `${((r[3] / r[2]) * 100).toFixed(1)}％` : "算出不可");
const n = (v: number) => v.toLocaleString("ja-JP");
const th = "px-3 py-2 text-left font-medium text-slate-700 border-b border-slate-200 whitespace-nowrap";
const td = "px-3 py-2 text-slate-600 border-b border-slate-200 whitespace-nowrap";

export default function PlacementStats({ company, children }: { company: keyof typeof DATA; children?: React.ReactNode }) {
  const c = DATA[company];
  return (
    <section id="placement" className="mb-10 scroll-mt-20">
      <h2 className="text-xl font-bold text-slate-800 mb-4">厚生労働省への届出でみる就職者数と早期離職</h2>
      <p className="text-sm text-slate-600 leading-relaxed mb-4">
        職業紹介会社は、紹介で就職した人数と、就職後6か月以内に離職した人数を国の「人材サービス総合サイト」に登録しています。{c.name}（許可番号 {c.permit}）の登録値は次のとおりです（2026年12月24日確認）。
      </p>
      <div className="overflow-x-auto rounded-xl border border-slate-200 mb-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className={th}>年度</th>
              <th className={th}>就職者数</th>
              <th className={th}>6か月以内の離職</th>
              <th className={th}>離職の割合</th>
            </tr>
          </thead>
          <tbody>
            {c.rows.map((r) => (
              <tr key={r[0]}>
                <th className={th}>{r[0]}</th>
                <td className={td}>{n(r[1])}人</td>
                <td className={td}>{n(r[3])}人</td>
                <td className={td}>{rate(r)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="text-sm text-slate-600 leading-relaxed space-y-3 mb-5">{children}</div>
      <h3 className="font-bold text-slate-800 mb-3 text-base">同じ届出で4社を並べた表</h3>
      <div className="overflow-x-auto rounded-xl border border-slate-200 mb-2">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100">
              <th className={th}>サービス</th>
              <th className={th}>就職者数</th>
              <th className={th}>離職の割合</th>
              <th className={th}>企業が払う手数料の実績率</th>
            </tr>
          </thead>
          <tbody>
            {PEERS.map((p) => {
              const r = DATA[p.key].rows.find((x) => x[0] === p.year) as Row;
              return (
                <tr key={p.key} className={p.key === company ? "bg-petrol-soft" : "bg-white"}>
                  <th className={th}>{p.key === company ? p.label : <Link href={p.href} className="text-petrol hover:underline">{p.label}</Link>}</th>
                  <td className={td}>{n(r[1])}人（{p.year}）</td>
                  <td className={td}>{rate(r)}</td>
                  <td className={td}>{p.fee}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 leading-relaxed">
        出典：<a href="https://jinzai.hellowork.mhlw.go.jp/JinzaiWeb/GICB101010.do?action=initDisp&screenId=GICB101010" target="_blank" rel="noopener" className="underline">厚生労働省 人材サービス総合サイト</a>（令和8年12月1日現在）。離職の割合は、無期雇用の就職者に対する「就職後6か月以内の離職者数」の割合を当サイトで計算した値です。ユニゾン・テクノロジーは無期雇用の就職者数が0人と登録されているため算出していません。全職種の合計で、エンジニアだけの値ではありません。手数料は採用した企業が支払うもので、求職者の負担はありません。
      </p>
    </section>
  );
}
