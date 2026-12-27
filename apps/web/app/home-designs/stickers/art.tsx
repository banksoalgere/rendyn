import type { ReactNode } from 'react';

const ink = '#211720';

function Decal({ outline, color, children }: { outline: string; color: string; children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 240 200" fill={ink} strokeLinejoin="round" strokeLinecap="round">
      <path d={outline} stroke="white" strokeWidth={17} />
      <path d={outline} stroke={ink} strokeWidth={4} fill={color} />
      {children}
    </svg>
  );
}

const star = 'M0 -20 6 -7 20 -6 10 4 13 19 0 12 -13 19 -10 4 -20 -6 -6 -7Z';

function Rating() {
  return (
    <Decal color="#ffdc29" outline="M120 10 145 33 179 31 187 64 211 87 195 117 193 152 160 162 137 188 106 174 72 180 59 148 31 128 42 94 33 62 66 46 84 18Z">
      <path d={star} transform="translate(93 78) rotate(-14)" />
      <path d={star} transform="translate(150 77) rotate(11)" />
      <path d="M78 108 Q120 166 164 105 M72 112l10 -9 M159 100l11 9" fill="none" stroke={ink} strokeWidth={6} />
      <text x={120} y={159} textAnchor="middle" fontWeight="950" fontSize={18} letterSpacing={1}>RATING</text>
    </Decal>
  );
}

function Switch() {
  return (
    <Decal color="#b4f469" outline="M70 48H170a52 52 0 0 1 0 104H70a52 52 0 0 1 0 -104Z">
      <circle cx="170" cy="100" r="42" />
      <g fill="none" stroke="#b4f469" strokeWidth={6}>
        <path d="M164 83c-23 10-16 39 6 39s29-29 6-39M170 76v21" />
      </g>
      <text x="32" y="110" fontSize="30" fontWeight={900} letterSpacing="-1.8" fontStyle="italic" textLength="87" lengthAdjust="spacingAndGlyphs">Switch</text>
    </Decal>
  );
}

function Command() {
  return (
    <Decal color="#b99afa" outline="M31 57Q36 36 56 36H182Q203 36 208 57L222 126Q228 158 203 162H37Q12 158 18 126Z">
      <path d="M18 126Q22 144 41 144H199Q218 144 222 126L220 149 207 161H35L20 150Z" />
      <rect x="35" y="41" width="170" height="93" rx="18" fill="#d9c2ff" stroke={ink} strokeWidth={4} />
      <path d="M79 102h36a10 10 0 1 1-10 10V76a10 10 0 1 1 10 10H79a10 10 0 1 1 10-10v36a10 10 0 1 1-10-10Z" transform="translate(-9 -6)" fill="none" stroke={ink} strokeWidth="6" />
      <text x="127" y="110" fontSize="63" fontWeight="850">K</text>
      <path d="M37 145 47 136M202 145 192 136" stroke={ink} strokeWidth="3" />
    </Decal>
  );
}

function Upload() {
  return (
    <Decal color="#80d8ff" outline="M54 166C0 166 4 90 44 89Q33 44 77 46C100 -10 189 21 180 72 233 62 245 158 184 162Z">
      <path d="M96 79 122 50 148 79H134V100H110V79Z" fill="white" stroke={ink} strokeWidth={4} />
      <text x="120" y="142" textAnchor="middle" fontSize="42" fontWeight="900" letterSpacing="-3">Upload</text>
      <path d="M65 76v14m-7-7h14m103 13h12m-6-6v12" fill="none" stroke={ink} strokeWidth={4} />
    </Decal>
  );
}

function Deck() {
  return (
    <Decal color="#ff694c" outline="M28 55Q25 43 37 40L109 19Q119 16 123 28L126 36 190 47Q217 50 209 76L188 173Q186 184 172 182L102 168 73 178Q61 182 57 168Z">
      <g transform="rotate(-15 84 100)">
        <rect x="43" y="31" width="94" height="138" rx="10" fill="#ff653e" stroke={ink} strokeWidth={4} />
        <path d="M69 76C31 49 72 36 69 54 80 35 102 63 69 76Z" />
      </g>
      <g transform="rotate(13 148 107)">
        <rect x="93" y="37" width="108" height="138" rx="11" fill="#fffbe9" stroke={ink} strokeWidth={4} />
        <path d="M148 51 177 87 148 121 119 87Z" fill="#ff613e" stroke={ink} strokeWidth="3" />
        <text x="145" y="155" fontSize="36" fontWeight="900" textAnchor="middle" letterSpacing="-2.6">Deck</text>
      </g>
    </Decal>
  );
}

function Confetti() {
  return (
    <Decal color="#ff8757" outline="M38 85 18 48 70 62 78 18 114 52 150 16 153 60 210 38 196 84 228 106 184 122 207 169 155 147 132 188 110 151 54 181 68 139 11 134Z">
      <g stroke={ink} fill="none" strokeWidth="6">
        <path d="m96 73-4-12m85 11 10-9m-36 70-1 12m-53-11-8 10" />
        <path d="M116 79Q112 48 127 69T143 48" strokeWidth={4} />
      </g>
      <text x="115" y="119" textAnchor="middle" fontStyle="italic" fontWeight="1000" fontSize="39" letterSpacing="-2.4" textLength="140" lengthAdjust="spacingAndGlyphs">Confetti</text>
    </Decal>
  );
}

export const decals = [Rating, Switch, Command, Upload, Deck, Confetti];
