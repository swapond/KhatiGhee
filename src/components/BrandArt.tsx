interface LogoProps {
  tone?: 'dark' | 'light';
  compact?: boolean;
}

/**
 * Brand wordmark modeled on the KhatiGhee moodboard:
 * golden earthen ghee pot with sun rays paired with bold serif italic lettering.
 */
export function KhatiGheeLogo({ tone = 'dark', compact = false }: LogoProps) {
  const wordColor = tone === 'light' ? '#FAF6ED' : '#193B2B';
  const potColor = tone === 'light' ? '#D9A441' : '#D9A441';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? '28' : '32'}
        height={compact ? '26' : '28'}
        viewBox="0 0 48 42"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M11 16L6 10M18 11L16 4M24 9V2M30 11L32 4M37 16L42 10"
          stroke={potColor}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <ellipse cx="24" cy="18.5" rx="8.5" ry="2.8" fill={potColor} />
        <path
          d="M15.5 19.5C13 22 11.5 25.5 12 29.8C12.6 34.8 17.5 38 24 38C30.5 38 35.4 34.8 36 29.8C36.5 25.5 35 22 32.5 19.5"
          fill={potColor}
        />
        <path
          d="M16.5 24.5C18.5 25.8 21.5 26.2 24 26.2"
          stroke={tone === 'light' ? '#193B2B' : '#FAF6ED'}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span
        className="font-bold tracking-tight italic leading-none"
        style={{
          fontFamily: 'Georgia, "Times New Roman", serif',
          fontSize: compact ? '1.3rem' : '1.48rem',
          color: wordColor,
        }}
      >
        KhatiGhee
      </span>
    </span>
  );
}

/**
 * Restrained terracotta woodblock-style Bengali village illustration
 * depicting palm trees, thatched hut, grazing cow, and rising sun.
 */
export function VillageHeritageIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 280"
      fill="none"
      role="img"
      aria-label="বাংলার গ্রামীণ ঐতিহ্যের রেখাচিত্র"
      className={className}
    >
      {/* Golden rising sun */}
      <circle cx="205" cy="72" r="44" fill="#D9A441" opacity="0.88" />

      {/* Distant horizon & fields */}
      <path d="M10 218H350" stroke="#A13D2D" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M20 202C70 198 110 204 160 200M210 196C260 193 305 198 345 195"
        stroke="#A13D2D"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Palm tree left */}
      <path
        d="M84 218C81 174 88 124 104 82"
        stroke="#A13D2D"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M104 82C86 70 66 72 48 84M104 82C84 62 72 48 64 34M104 82C112 60 128 46 146 42M104 82C126 76 144 82 158 96M104 82C100 100 84 114 66 122M104 82C116 96 126 112 132 128"
        stroke="#A13D2D"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M66 110C76 102 88 94 100 86M140 80C128 80 116 82 104 82"
        stroke="#A13D2D"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Thatched Bengali hut */}
      <path
        d="M192 146L266 96L342 146H192Z"
        fill="#FAF6ED"
        stroke="#A13D2D"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M214 144L266 108M236 144L276 114M258 144L288 120M282 144L302 126M308 144L320 132"
        stroke="#A13D2D"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect
        x="212"
        y="146"
        width="108"
        height="72"
        fill="#FAF6ED"
        stroke="#A13D2D"
        strokeWidth="2.6"
      />
      <path
        d="M212 162H320M212 178H320M212 194H320"
        stroke="#A13D2D"
        strokeWidth="1.1"
        opacity="0.45"
      />
      <rect x="242" y="170" width="24" height="48" fill="#FAF6ED" stroke="#A13D2D" strokeWidth="2.4" />
      <rect x="282" y="168" width="22" height="22" fill="#FAF6ED" stroke="#A13D2D" strokeWidth="2.2" />
      <path d="M293 168V190M282 179H304" stroke="#A13D2D" strokeWidth="1.6" />

      {/* Grazing village cow */}
      <g transform="translate(96, 152)">
        <path
          d="M18 44C22 22 36 14 62 16C76 17 88 22 96 34C102 42 108 50 112 62H104C98 52 94 46 86 46H40C32 46 28 54 24 66H18V44Z"
          fill="#FAF6ED"
          stroke="#A13D2D"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Back & legs */}
        <path
          d="M36 46L34 68M46 46L44 68M78 46L76 68M88 46L90 68"
          stroke="#A13D2D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Head leaning gently to graze */}
        <path
          d="M18 44L8 56C6 59 6 63 10 64L20 64L26 52"
          fill="#FAF6ED"
          stroke="#A13D2D"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Horn & ear */}
        <path d="M16 42L12 34M20 43L26 37" stroke="#A13D2D" strokeWidth="2" strokeLinecap="round" />
        {/* Tail */}
        <path d="M98 34C106 38 110 48 108 56" stroke="#A13D2D" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Grass tufts foreground */}
      <path
        d="M28 242C30 232 34 226 38 222M36 244C40 235 46 230 52 228M112 246C110 236 106 229 102 226M118 248C122 238 128 232 136 228M236 246C238 236 244 230 250 227M318 244C316 234 312 226 306 222"
        stroke="#A13D2D"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M18 248H342" stroke="#A13D2D" strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

/** Custom heritage line icon: Cow */
export function CowLineIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 36" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 18C14 12 22 9 32 10C38 10.6 41 13 42 18C42.5 21 41 24 38 25H16C13 25 11.2 22 12 18Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 16L6 19C5 20 5 22 7 23L13 23" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10 15L8 10M14 14L17 10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M18 25V32M23 25V31M33 25V32M38 25V31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M42 17C44.5 18.5 45.5 22 44.5 26" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Custom heritage line icon: Earthen ghee handi */
export function HandiLineIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 36" fill="none" aria-hidden="true" className={className}>
      <ellipse cx="20" cy="10" rx="8.5" ry="3" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 12C8.5 15 7 19.5 7.5 24C8 29 13.5 32.5 20 32.5C26.5 32.5 32 29 32.5 24C33 19.5 31.5 15 28 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M13 22C16 23.8 24 23.8 27 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/** Custom heritage line icon: Leaf branch */
export function LeafLineIcon({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 36" fill="none" aria-hidden="true" className={className}>
      <path d="M8 29C14 23 21 16 32 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M15 22C14 16 17 12 22 11C21 16 18 20 15 22Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M19 20C24 22 29 20 32 15C27 14 22 16 19 20Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M11 26C9 22 9.5 18 13 16" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/** Restrained traditional Bengali Alpona floral motif */
export function AlponaMotif({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="7" stroke="#D9A441" strokeWidth="2" />
      <circle cx="32" cy="32" r="2.8" fill="#D9A441" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 32 32)`}>
          <path
            d="M32 6C27 13 27 20 32 24C37 20 37 13 32 6Z"
            stroke="#FAF6ED"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="14" r="1.4" fill="#D9A441" />
        </g>
      ))}
    </svg>
  );
}
