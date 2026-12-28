const face = <path d="M52 53v7m16 -7v7M49 69Q60 82 71 69" fill="none" />;
const stickers = {
  star: (
    <>
      <path fill="#ffdb2a" d="M60 4 76 40 116 44 85 72 94 112 60 92 24 112 34 72 4 44 44 40Z" />
      {face}
    </>
  ),
  cursor: <path fill="#668cff" d="M16 8 110 61 69 69 45 110Z" />,
  flower: (
    <>
      <path fill="#ff7244" d="M60 24C84 -20 117 17 94 42C137 40 116 97 88 82C111 125 50 128 53 94C35 131 -5 97 22 75C-15 65 8 14 38 37C24 3 58 -8 60 24Z" />
      {face}
    </>
  ),
  toggle: (
    <>
      <rect x="4" y="30" width="112" height="60" rx="30" fill="#65de7e" />
      <circle cx="84" cy="60" r="23" fill="white" />
    </>
  ),
  squiggle: <path d="M14 86Q94 -39 49 57T107 36" stroke="#8653ff" strokeWidth="22" fill="none" />,
  window: (
    <>
      <rect x="7" y="16" width="106" height="88" rx="10" fill="#fff8ec" />
      <path d="M7 37H113M19 27h1m9 0h1" />
      <g transform="translate(0 10)">{face}</g>
    </>
  ),
};

export type StickerName = keyof typeof stickers;

export function Sticker({ name, className }: { name: StickerName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 120 120" stroke="#21182a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      {stickers[name]}
    </svg>
  );
}

export function Stickers({ className }: { className: string }) {
  return (
    <div className={className} aria-hidden="true">
      {(Object.keys(stickers) as StickerName[]).map(name => <Sticker key={name} name={name} />)}
    </div>
  );
}
