import React, { useId } from 'react';

/**
 * TODO: [ASSET SWAP] Once final assets are ready, place them in `src/assets/`
 * and pass/import them here:
 *   import toothPng from '../assets/tooth.png';
 *   import hillPng from '../assets/hill.png';
 *   import cloudsPng from '../assets/clouds.png';
 */

interface ToothProps {
  className?: string;
  src?: string;
  decorative?: boolean;
}

/**
 * 3D Glossy Glass Tooth placeholder SVG.
 * Uses layered lime-green and white gradients, specular highlights, rim reflections, and a soft ground shadow.
 * Pass `src={toothPng}` to swap in the final transparent 3D PNG asset.
 */
export const GlassToothVisual: React.FC<ToothProps> = ({
  className = 'w-64 h-auto',
  src,
  decorative = false,
}) => {
  if (src) {
    return (
      <img
        src={src}
        alt={decorative ? '' : 'Glossy 3D glass tooth representing modern dental care at Mandriya Dental'}
        aria-hidden={decorative}
        className={className}
        loading="eager"
        decoding="async"
      />
    );
  }

  return (
    <svg
      viewBox="0 0 360 430"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Glossy 3D glass tooth illustration'}
      aria-hidden={decorative}
    >
      <defs>
        {/* Main translucent glass body */}
        <radialGradient id="toothBody" cx="38%" cy="28%" r="72%" fx="32%" fy="22%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="32%" stopColor="#F1F8E9" stopOpacity="0.94" />
          <stop offset="68%" stopColor="#DCEDC8" stopOpacity="0.88" />
          <stop offset="92%" stopColor="#C5E1A5" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#9CCC65" stopOpacity="0.95" />
        </radialGradient>

        {/* Internal lime-green refraction core */}
        <linearGradient id="toothInnerDepth" x1="80" y1="60" x2="290" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="45%" stopColor="#DCEDC8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0.38" />
        </linearGradient>

        {/* Crown top gloss */}
        <linearGradient id="crownGloss" x1="115" y1="44" x2="225" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        {/* Left rim highlight */}
        <linearGradient id="rimLight" x1="55" y1="90" x2="120" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F1F8E9" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#C5E1A5" stopOpacity="0.15" />
        </linearGradient>

        {/* Right glass edge refraction */}
        <linearGradient id="rightRefract" x1="295" y1="85" x2="235" y2="355" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
          <stop offset="50%" stopColor="#9CCC65" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0.55" />
        </linearGradient>

        {/* Ground contact shadow */}
        <radialGradient id="toothShadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#33691E" stopOpacity="0.36" />
          <stop offset="55%" stopColor="#7CB342" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0" />
        </radialGradient>

        <filter id="softGlow" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="180" cy="404" rx="92" ry="18" fill="url(#toothShadow)" />

      {/* Subtle outer halo */}
      <path
        d="M126 42C82 42 52 78 55 129C58 176 79 216 95 278C105 318 116 364 137 368C156 371 163 333 172 296C175 282 185 282 188 296C197 333 204 371 223 368C244 364 255 318 265 278C281 216 302 176 305 129C308 78 278 42 234 42C207 42 195 57 180 57C165 57 153 42 126 42Z"
        fill="#FFFFFF"
        fillOpacity="0.18"
        filter="url(#softGlow)"
      />

      {/* Main glass tooth silhouette */}
      <path
        d="M126 44C83 44 54 79 57 129C60 175 81 215 97 276C107 315 117 361 137 365C155 368 162 331 171 294C174.5 280 185.5 280 189 294C198 331 205 368 223 365C243 361 253 315 263 276C279 215 300 175 303 129C306 79 277 44 234 44C207 44 195 59 180 59C165 59 153 44 126 44Z"
        fill="url(#toothBody)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="3"
      />

      {/* Inner sculptural shading */}
      <path
        d="M128 56C92 56 68 85 70 128C73 169 92 206 107 265C116 300 124 342 138 346C150 349 157 314 166 282C171 264 189 264 194 282C203 314 210 349 222 346C236 342 244 300 253 265C268 206 287 169 290 128C292 85 268 56 232 56C209 56 196 70 180 70C164 70 151 56 128 56Z"
        fill="url(#toothInnerDepth)"
      />

      {/* Right glass thickness band */}
      <path
        d="M234 48C272 48 299 81 296 128C293 173 273 211 257 273C248 309 239 351 223 358C234 342 242 302 250 267C264 209 282 172 284 128C286 89 264 60 231 57C224 56 226 48 234 48Z"
        fill="url(#rightRefract)"
      />

      {/* Crown groove reflection */}
      <path
        d="M138 69C152 80 166 86 180 86C194 86 208 80 222 69"
        stroke="#FFFFFF"
        strokeOpacity="0.65"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Large curved specular highlight on left cusp */}
      <path
        d="M118 66C92 71 76 96 77 128C78 153 86 177 96 202C102 171 112 142 128 118C141 98 145 77 136 68C131 64 124 65 118 66Z"
        fill="url(#crownGloss)"
      />

      {/* Crisp glass specular streak */}
      <path
        d="M84 122C85 95 101 76 124 72"
        stroke="#FFFFFF"
        strokeWidth="6"
        strokeLinecap="round"
        strokeOpacity="0.92"
      />
      <circle cx="85" cy="142" r="4.5" fill="#FFFFFF" fillOpacity="0.9" />

      {/* Secondary highlight on right cusp */}
      <path
        d="M244 74C261 79 273 94 276 113"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Left lower root rim light */}
      <path
        d="M106 244C114 278 122 318 134 342"
        stroke="url(#rimLight)"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Small sparkle star accent */}
      <path
        d="M258 92L261 102L271 105L261 108L258 118L255 108L245 105L255 102L258 92Z"
        fill="#FFFFFF"
        fillOpacity="0.92"
      />
    </svg>
  );
};

interface HillProps {
  className?: string;
  src?: string;
}

/**
 * Lush grassy hill with subtle swaying wildflowers at the base of the Hero card.
 * Pass `src={hillPng}` to swap in a custom PNG asset.
 */
export const GrassHillVisual: React.FC<HillProps> = ({ className = '', src }) => {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`w-full h-auto object-cover select-none pointer-events-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 1440 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`w-full h-full select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hillBack" x1="720" y1="60" x2="720" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6CCB6A" />
          <stop offset="55%" stopColor="#46AE56" />
          <stop offset="100%" stopColor="#2F8D48" />
        </linearGradient>
        <linearGradient id="hillFront" x1="720" y1="95" x2="720" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7FD86E" />
          <stop offset="48%" stopColor="#4FBC5C" />
          <stop offset="100%" stopColor="#2C8644" />
        </linearGradient>
        <radialGradient id="hillSunGlow" cx="50%" cy="20%" r="50%">
          <stop offset="0%" stopColor="#C4F49A" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7FD86E" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft distant rolling ridge */}
      <path
        d="M-40 220C210 110 520 96 760 128C1010 160 1240 120 1480 185V310H-40V220Z"
        fill="url(#hillBack)"
        opacity="0.88"
      />

      {/* Primary foreground meadow hill */}
      <path
        d="M-40 250C260 145 520 112 720 112C920 112 1190 152 1480 245V310H-40V250Z"
        fill="url(#hillFront)"
      />

      {/* Sunlight highlight along hill crest */}
      <ellipse cx="720" cy="145" rx="420" ry="62" fill="url(#hillSunGlow)" />

      {/* Subtle grass tufts and swaying wildflowers */}
      <g className="animate-flower-sway" style={{ transformOrigin: '340px 215px' }}>
        <path d="M340 215C338 198 334 188 331 180" stroke="#2D8A46" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="331" cy="178" r="4.5" fill="#FFFFFF" />
        <circle cx="331" cy="178" r="2" fill="#FFD54F" />
      </g>

      <g className="animate-flower-sway-delayed" style={{ transformOrigin: '470px 175px' }}>
        <path d="M470 175C472 162 475 153 478 147" stroke="#2D8A46" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="478" cy="145" r="4" fill="#FFF8E1" />
        <circle cx="478" cy="145" r="1.8" fill="#FFB300" />
      </g>

      <g className="animate-flower-sway" style={{ transformOrigin: '575px 148px' }}>
        <path d="M575 148C573 136 571 129 569 124" stroke="#2F8E47" strokeWidth="2" strokeLinecap="round" />
        <circle cx="569" cy="122" r="3.6" fill="#F1F8E9" />
        <circle cx="569" cy="122" r="1.6" fill="#7CB342" />
      </g>

      <g className="animate-flower-sway-delayed" style={{ transformOrigin: '865px 146px' }}>
        <path d="M865 146C868 134 870 127 873 121" stroke="#2F8E47" strokeWidth="2" strokeLinecap="round" />
        <circle cx="873" cy="119" r="3.8" fill="#FFFFFF" />
        <circle cx="873" cy="119" r="1.7" fill="#FFD54F" />
      </g>

      <g className="animate-flower-sway" style={{ transformOrigin: '995px 176px' }}>
        <path d="M995 176C992 162 989 152 986 145" stroke="#2D8A46" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="986" cy="143" r="4.4" fill="#FFFFFF" />
        <circle cx="986" cy="143" r="2" fill="#FFCA28" />
      </g>

      <g className="animate-flower-sway-delayed" style={{ transformOrigin: '1120px 212px' }}>
        <path d="M1120 212C1123 197 1126 189 1130 182" stroke="#2B8442" strokeWidth="2.3" strokeLinecap="round" />
        <circle cx="1130" cy="180" r="4.2" fill="#DCEDC8" />
        <circle cx="1130" cy="180" r="1.8" fill="#689F38" />
      </g>
    </svg>
  );
};

interface CloudsProps {
  className?: string;
  src?: string;
}

/**
 * Soft atmospheric clouds sitting behind the grassy hill in the Hero card.
 * Pass `src={cloudsPng}` to swap in a custom PNG asset.
 */
export const CloudsVisual: React.FC<CloudsProps> = ({ className = '', src }) => {
  if (src) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={`w-full h-auto object-cover select-none pointer-events-none ${className}`}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 1440 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`w-full h-full select-none pointer-events-none animate-cloud-drift ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="cloudGrad" x1="720" y1="40" x2="720" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#F1F8E9" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#DCEDC8" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Left cloud bank */}
      <g opacity="0.88" fill="url(#cloudGrad)">
        <circle cx="90" cy="240" r="110" />
        <circle cx="210" cy="215" r="95" />
        <circle cx="320" cy="255" r="85" />
        <circle cx="430" cy="275" r="70" />
      </g>
      {/* Right cloud bank */}
      <g opacity="0.88" fill="url(#cloudGrad)">
        <circle cx="1360" cy="235" r="115" />
        <circle cx="1235" cy="210" r="92" />
        <circle cx="1115" cy="250" r="82" />
        <circle cx="1010" cy="275" r="68" />
      </g>
      {/* Soft center mist */}
      <ellipse cx="720" cy="275" rx="340" ry="72" fill="#FFFFFF" fillOpacity="0.45" />
    </svg>
  );
};

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Clinic brand mark + name.
 * TODO: [ASSET SWAP] Replace inner SVG if a custom clinic logo file is supplied.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full shadow-sm ${
          isLight
            ? 'bg-white text-[#7CB342]'
            : 'bg-gradient-to-br from-[#7CB342] to-[#9CCC65] text-white'
        }`}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M11.6 6.5C8.5 6.5 6.8 9.1 7 12.6C7.3 15.9 9 18.8 10.1 22.9C10.6 24.8 11.6 26 12.8 26C14 26 14.5 24.2 15.2 21.5C15.5 20.3 16.5 20.3 16.8 21.5C17.5 24.2 18 26 19.2 26C20.4 26 21.4 24.8 21.9 22.9C23 18.8 24.7 15.9 25 12.6C25.2 9.1 23.5 6.5 20.4 6.5C18.7 6.5 17.3 7.5 16 7.5C14.7 7.5 13.3 6.5 11.6 6.5Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-slate-900'
          }`}
        >
          Mandriya <span className={isLight ? 'text-[#DCEDC8] font-medium' : 'text-[#7CB342]'}>Dental</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wide ${
            isLight ? 'text-white/75' : 'text-slate-500'
          }`}
        >
          The Modern Dentistry
        </span>
      </span>
    </span>
  );
};

interface SectionEyebrowProps {
  label: string;
  variant?: 'dark' | 'light';
}

/**
 * Editorial section eyebrow with a thin horizontal rule and tracked uppercase label.
 */
export const SectionEyebrow: React.FC<SectionEyebrowProps> = ({
  label,
  variant = 'dark',
}) => {
  const isLight = variant === 'light';
  return (
    <div className="flex items-center gap-3">
      <span
        className={`h-px w-8 ${isLight ? 'bg-white/80' : 'bg-[#7CB342]'}`}
        aria-hidden="true"
      />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${
          isLight ? 'text-white/90' : 'text-slate-500'
        }`}
      >
        {label}
      </span>
    </div>
  );
};

interface RevealWordsProps {
  segments: Array<{ text: string; italic?: boolean; className?: string }>;
}

/**
 * Splits heading text into masked word spans for ScrollTrigger word reveals,
 * while preserving mixed sans + Playfair Display italic accent typography.
 */
export const RevealWords: React.FC<RevealWordsProps> = ({ segments }) => {
  return (
    <>
      {segments.map((seg, segIdx) => {
        const words = seg.text.split(' ');
        return words.map((word, wordIdx) => {
          const isLastWordOfSeg = wordIdx === words.length - 1;
          const isLastSeg = segIdx === segments.length - 1;
          return (
            <React.Fragment key={`${segIdx}-${wordIdx}`}>
              <span className="reveal-word-wrap">
                <span
                  className={`reveal-word ${
                    seg.italic ? 'font-serif-italic font-normal' : ''
                  } ${seg.className ?? ''}`}
                >
                  {word}
                </span>
              </span>
              {!(isLastWordOfSeg && isLastSeg) && ' '}
            </React.Fragment>
          );
        });
      })}
    </>
  );
};

/**
 * Shared SVG gradient definitions and layered botanical wave paths.
 * Supports optional height scaling and an SVG clipPath for curved sections.
 */
export const BotanicalGreenSvgLayers: React.FC<{
  height?: number;
  clipPathD?: string;
}> = ({ height = 720, clipPathD }) => {
  const uid = useId().replace(/:/g, '');
  const clipId = `bg-clip-${uid}`;
  const baseGrad = `bg-base-${uid}`;
  const glowTop = `bg-glow-top-${uid}`;
  const glowMid = `bg-glow-mid-${uid}`;
  const shadowLeft = `bg-shadow-left-${uid}`;
  const waveLeft = `bg-wave-left-${uid}`;
  const waveRightA = `bg-wave-right-a-${uid}`;
  const waveRightB = `bg-wave-right-b-${uid}`;
  const waveBottom = `bg-wave-bottom-${uid}`;
  const scaleY = height / 720;

  const layers = (
    <>
      <rect width="1440" height="720" fill={`url(#${baseGrad})`} />
      <rect width="1440" height="720" fill={`url(#${glowTop})`} />
      <rect width="1440" height="720" fill={`url(#${glowMid})`} />
      <rect width="1440" height="720" fill={`url(#${shadowLeft})`} />
      <path
        d="M-60,-20 C90,150 40,390 190,590 C270,695 420,730 560,740 L-60,740 Z"
        fill={`url(#${waveLeft})`}
      />
      <path
        d="M1480,-20 L1480,740 L840,740 C940,560 1160,500 1245,320 C1310,185 1190,65 1030,-20 Z"
        fill={`url(#${waveRightA})`}
      />
      <path
        d="M1480,140 L1480,740 L690,740 C860,645 1055,585 1195,435 C1315,305 1375,205 1480,140 Z"
        fill={`url(#${waveRightB})`}
      />
      <path
        d="M-40,595 C240,655 520,560 810,605 C1060,644 1280,560 1480,505 L1480,740 L-40,740 Z"
        fill={`url(#${waveBottom})`}
      />
    </>
  );

  return (
    <>
      <defs>
        {clipPathD && (
          <clipPath id={clipId}>
            <path d={clipPathD} />
          </clipPath>
        )}
        <linearGradient id={baseGrad} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#528625" />
          <stop offset="42%" stopColor="#72AA3B" />
          <stop offset="76%" stopColor="#7FB843" />
          <stop offset="100%" stopColor="#4F8223" />
        </linearGradient>

        <radialGradient id={glowTop} cx="46%" cy="22%" r="54%">
          <stop offset="0%" stopColor="#A9DC64" stopOpacity="0.58" />
          <stop offset="48%" stopColor="#8BC34A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={glowMid} cx="72%" cy="54%" r="46%">
          <stop offset="0%" stopColor="#B8E574" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#8BC34A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={shadowLeft} cx="10%" cy="86%" r="52%">
          <stop offset="0%" stopColor="#3B6618" stopOpacity="0.52" />
          <stop offset="55%" stopColor="#4A7A20" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#558B2F" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={waveLeft} x1="0%" y1="15%" x2="45%" y2="95%">
          <stop offset="0%" stopColor="#3E6B1A" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#5C922B" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#7CB342" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={waveRightA} x1="65%" y1="0%" x2="95%" y2="100%">
          <stop offset="0%" stopColor="#C5E887" stopOpacity="0.42" />
          <stop offset="50%" stopColor="#9CCC65" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#6EA336" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id={waveRightB} x1="48%" y1="30%" x2="100%" y2="92%">
          <stop offset="0%" stopColor="#AED581" stopOpacity="0.24" />
          <stop offset="52%" stopColor="#8BC34A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#3D6919" stopOpacity="0.38" />
        </linearGradient>

        <linearGradient id={waveBottom} x1="15%" y1="100%" x2="85%" y2="55%">
          <stop offset="0%" stopColor="#9CCC65" stopOpacity="0.2" />
          <stop offset="55%" stopColor="#7CB342" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#4B7B20" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <g clipPath={clipPathD ? `url(#${clipId})` : undefined}>
        {scaleY === 1 ? layers : <g transform={`scale(1 ${scaleY})`}>{layers}</g>}
      </g>
    </>
  );
};

/**
 * Rich layered botanical-green backdrop with deep ambient corner shadows,
 * gentle radial lighting, and smooth layered gradient waves.
 */
export const BotanicalGreenBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <BotanicalGreenSvgLayers />
      </svg>

      <div
        className="absolute inset-0 rounded-[inherit]"
        style={{
          boxShadow:
            'inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -18px 40px -22px rgba(42, 74, 15, 0.45)',
        }}
      />
    </div>
  );
};

/**
 * Soft pale-sage and silk-white layered wave backdrop for the Doctor section.
 */
export const DoctorWaveBackdrop: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const canvasGrad = `doc-canvas-${uid}`;
  const glowLeft = `doc-glow-left-${uid}`;
  const glowRight = `doc-glow-right-${uid}`;
  const topLeftWave = `doc-tl-wave-${uid}`;
  const topLeftFold = `doc-tl-fold-${uid}`;
  const leftSweep = `doc-left-sweep-${uid}`;
  const bottomLeftFold = `doc-bl-fold-${uid}`;
  const topRightWave = `doc-tr-wave-${uid}`;
  const bottomRightA = `doc-br-a-${uid}`;
  const bottomRightB = `doc-br-b-${uid}`;
  const crestStroke = `doc-crest-${uid}`;
  const softBlur = `doc-blur-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id={canvasGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5F9EF" />
            <stop offset="45%" stopColor="#FAFBF7" />
            <stop offset="100%" stopColor="#F4F9EC" />
          </linearGradient>

          <radialGradient id={glowLeft} cx="12%" cy="22%" r="45%">
            <stop offset="0%" stopColor="#DDF0C6" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#EEF7E3" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#FAFBF7" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={glowRight} cx="88%" cy="65%" r="48%">
            <stop offset="0%" stopColor="#D6ECB9" stopOpacity="0.65" />
            <stop offset="52%" stopColor="#EAF5DC" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FAFBF7" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={topLeftWave} x1="0%" y1="0%" x2="78%" y2="85%">
            <stop offset="0%" stopColor="#CFE7B1" stopOpacity="0.52" />
            <stop offset="52%" stopColor="#EBF5DF" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={topLeftFold} x1="0%" y1="5%" x2="85%" y2="85%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#E8F4D9" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#C5E1A5" stopOpacity="0.25" />
          </linearGradient>

          <linearGradient id={leftSweep} x1="0%" y1="35%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#DFEFCC" stopOpacity="0.55" />
            <stop offset="58%" stopColor="#F3F9EC" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#FAFBF7" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={bottomLeftFold} x1="0%" y1="75%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#D2E8B8" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#EFF7E5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FAFBF7" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={topRightWave} x1="85%" y1="0%" x2="35%" y2="85%">
            <stop offset="0%" stopColor="#D6ECBA" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#EDF6E1" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={bottomRightA} x1="35%" y1="90%" x2="98%" y2="25%">
            <stop offset="0%" stopColor="#F8FCF3" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#E6F3D5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#C9E3AA" stopOpacity="0.62" />
          </linearGradient>

          <linearGradient id={bottomRightB} x1="30%" y1="95%" x2="100%" y2="35%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#ECF6DF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#CBE4AD" stopOpacity="0.52" />
          </linearGradient>

          <linearGradient id={crestStroke} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
          </linearGradient>

          <filter id={softBlur} x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        <rect width="1440" height="760" fill={`url(#${canvasGrad})`} />
        <rect width="1440" height="760" fill={`url(#${glowLeft})`} />
        <rect width="1440" height="760" fill={`url(#${glowRight})`} />

        <path
          d="M-40,-20 L510,-20 C380,105 265,145 160,225 C70,295 25,365 -40,435 Z"
          fill={`url(#${topLeftWave})`}
        />
        <path
          d="M-40,145 C85,118 190,55 305,-20 L435,-20 C320,98 205,190 95,252 C32,288 -8,312 -40,340 Z"
          fill={`url(#${topLeftFold})`}
        />
        <path
          d="M-40,145 C85,118 190,55 305,-20"
          stroke={`url(#${crestStroke})`}
          strokeWidth="3"
          fill="none"
        />

        <path
          d="M-40,295 C80,360 125,480 230,600 C310,692 455,750 640,780 L-40,780 Z"
          fill={`url(#${leftSweep})`}
        />
        <path
          d="M-40,515 C115,570 215,658 380,780 L-40,780 Z"
          fill={`url(#${bottomLeftFold})`}
        />

        <path
          d="M1040,-20 L1480,-20 L1480,520 C1380,430 1285,350 1235,230 C1190,122 1135,38 1040,-20 Z"
          fill={`url(#${topRightWave})`}
        />

        <path
          d="M610,780 C820,705 985,595 1170,512 C1310,450 1405,388 1480,320 L1480,780 Z"
          fill={`url(#${bottomRightA})`}
        />
        <path
          d="M610,780 C820,705 985,595 1170,512 C1310,450 1405,388 1480,320"
          stroke={`url(#${crestStroke})`}
          strokeWidth="3.5"
          fill="none"
        />

        <path
          d="M875,780 C1040,695 1185,632 1320,570 C1395,535 1445,495 1480,455"
          stroke="#9CCC65"
          strokeOpacity="0.22"
          strokeWidth="16"
          filter={`url(#${softBlur})`}
          fill="none"
        />
        <path
          d="M875,780 C1040,695 1185,632 1320,570 C1395,535 1445,495 1480,455 L1480,780 Z"
          fill={`url(#${bottomRightB})`}
        />
        <path
          d="M875,780 C1040,695 1185,632 1320,570 C1395,535 1445,495 1480,455"
          stroke={`url(#${crestStroke})`}
          strokeWidth="2.5"
          fill="none"
        />
      </svg>

      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F7FBF3]/85 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F7FBF3]/85 to-transparent" />
    </div>
  );
};
