// ASP発行の広告タグをverbatim出力するCTA（2026-12-23 承認分・tomomi-2 が管理画面から発行したコードそのまま）
// タグ文字列（href・img・パラメータ・空白）は1文字も変更しないこと（バイト厳密一致）。
// ステマ規制対応: 広告表記「※本リンクはプロモーション（PR）です。」を必ず併記する。

const AFF_TAGS: Record<string, string> = {
  // A8「AXIS Agent」（s00000020769001）テキストリンク
  "axis-agent":
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+G9UN4I+4G96+5YRHE" rel="nofollow">【AXIS Agent（アクシスエージェント）】</a> <img border="0" width="1" height="1" src="https://www17.a8.net/0.gif?a8mat=4BIQI9+G9UN4I+4G96+5YRHE" alt="">',
  // A8「AIdea Career」（s00000022804004）テキストリンク
  "aidea-career":
    '<a href="https://px.a8.net/svt/ejp?a8mat=4BIQI9+9BSL1U+4VYG+NTRMQ" rel="nofollow">AI・ITエンジニアの転職ならAIdea Career(アイデアキャリア)</a> <img border="0" width="1" height="1" src="https://www19.a8.net/0.gif?a8mat=4BIQI9+9BSL1U+4VYG+NTRMQ" alt="">',
  // felmat「ユニゾンキャリア」（11110・経験者向け）テキストリンク
  "unison-career":
    '<a href="https://t.felmat.net/fmcl?ak=K11110T.1.K153676V.D138026L" target="_blank" rel="nofollow noopener">ITエンジニア専門の転職エージェント【ユニゾンキャリア】</a><img src="https://t.felmat.net/fmimp/K11110T.K153676V.D138026L" width="1" height="1" alt="" style="border:none;" />',
  // TCS「リクルートエージェント」（RCTC2）テキストリンク（計測画像なし）
  "recruit-agent":
    '<a href="https://www.tcs-asp.net/alink?AC=C139536&LC=RCTC2&SQ=36&isq=100" title="">リクルートエージェント</a>',
  // TCS「リクルートダイレクトスカウト」（RTCR1）テキストリンク（計測画像なし）
  "recruit-direct-scout":
    '<a href="https://www.tcs-asp.net/alink?AC=C139536&LC=RTCR1&SQ=36&isq=100" title="">リクルートダイレクトスカウト</a>',
};

export default function AffCta({ slug, heading, note }: { slug: string; heading?: string; note?: string }) {
  const tag = AFF_TAGS[slug];
  if (!tag) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 my-8 text-center text-slate-800">
      {heading && <p className="font-bold text-slate-800 mb-3">{heading}</p>}
      <div
        className="text-base font-bold [&_a]:text-petrol-deep [&_a]:underline hover:[&_a]:no-underline"
        dangerouslySetInnerHTML={{ __html: tag }}
      />
      {note && <p className="text-xs text-slate-500 mt-3">{note}</p>}
      <p className="text-xs text-slate-500 mt-2">※本リンクはプロモーション（PR）です。</p>
    </div>
  );
}
