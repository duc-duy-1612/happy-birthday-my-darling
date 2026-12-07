import React from 'react';

interface TreeProps {
  x: number;
  baseY: number;
  scale?: number;
  variant: 'teal' | 'emerald' | 'pink' | 'purple' | 'mint';
}

const TREE_PALETTES = {
  teal: { dark: '#145263', mid: '#1f8387', light: '#4ec0a3', tip: '#95e5bc', trunk: '#6b473a' },
  emerald: { dark: '#1d6f60', mid: '#35aa82', light: '#74d79b', tip: '#b7f2be', trunk: '#785040' },
  pink: { dark: '#bf65a8', mid: '#e88cc7', light: '#f9b5de', tip: '#ffe0f4', trunk: '#7f545f' },
  purple: { dark: '#6d55ad', mid: '#9278d1', light: '#ba9feb', tip: '#dfd0fa', trunk: '#684f6e' },
  mint: { dark: '#46a391', mid: '#72c9ab', light: '#a8e6c6', tip: '#dbf9e3', trunk: '#7a5c52' },
};

/**
 * Soft organic layered pixel-art pine/cypress silhouette matching the dreamy
 * painterly pixel forest in the video reference.
 */
const PixelPineTree: React.FC<TreeProps> = ({ x, baseY, scale = 1, variant }) => {
  const c = TREE_PALETTES[variant];
  return (
    <g transform={`translate(${x}, ${baseY}) scale(${scale})`}>
      {/* Trunk */}
      <rect x="-3" y="-15" width="6" height="17" fill={c.trunk} />
      <rect x="-1" y="-15" width="2" height="17" fill="#926858" opacity="0.55" />

      {/* Organic rounded pixel canopy clusters */}
      <rect x="-17" y="-27" width="34" height="12" fill={c.dark} />
      <rect x="-19" y="-24" width="38" height="7" fill={c.dark} />
      <rect x="-15" y="-31" width="30" height="9" fill={c.mid} />
      <rect x="-11" y="-33" width="20" height="7" fill={c.light} />
      <rect x="-7" y="-35" width="11" height="4" fill={c.tip} />

      <rect x="-14" y="-44" width="28" height="12" fill={c.dark} />
      <rect x="-16" y="-41" width="32" height="7" fill={c.mid} />
      <rect x="-12" y="-49" width="24" height="10" fill={c.mid} />
      <rect x="-9" y="-51" width="16" height="7" fill={c.light} />
      <rect x="-6" y="-53" width="9" height="4" fill={c.tip} />

      <rect x="-10" y="-60" width="20" height="10" fill={c.dark} />
      <rect x="-11" y="-57" width="22" height="6" fill={c.mid} />
      <rect x="-8" y="-65" width="16" height="10" fill={c.mid} />
      <rect x="-6" y="-67" width="11" height="7" fill={c.light} />
      <rect x="-4" y="-69" width="6" height="4" fill={c.tip} />

      <rect x="-5" y="-75" width="10" height="8" fill={c.mid} />
      <rect x="-4" y="-79" width="7" height="6" fill={c.light} />
      <rect x="-2" y="-83" width="4" height="5" fill={c.tip} />
    </g>
  );
};

const PixelPuffCloud: React.FC<{ x: number; y: number; scale?: number; flip?: boolean }> = ({
  x,
  y,
  scale = 1,
  flip = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${flip ? -scale : scale}, ${scale})`}>
    {/* Outer fluffy puff silhouette */}
    <rect x="-42" y="14" width="84" height="22" fill="#e6b6e2" />
    <rect x="-36" y="4" width="72" height="18" fill="#f3c1e3" />
    <rect x="-26" y="-8" width="42" height="16" fill="#f7cae7" />
    <rect x="-16" y="-16" width="24" height="12" fill="#fce1f3" />
    <rect x="6" y="-4" width="26" height="14" fill="#f6c7e6" />
    <rect x="14" y="-10" width="14" height="8" fill="#fde5f5" />
    {/* Soft bottom lavender shadow */}
    <rect x="-38" y="30" width="76" height="12" fill="#dab7e6" />
    <rect x="-28" y="38" width="56" height="8" fill="#d3bbea" opacity="0.7" />
  </g>
);

export const PastelForestBg: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`pastel-forest-bg ${className ?? ''}`} aria-hidden="true">
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className="pastel-forest-svg"
      shapeRendering="crispEdges"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72ceef" />
          <stop offset="46%" stopColor="#a5e4f9" />
          <stop offset="80%" stopColor="#e2f5fc" />
          <stop offset="100%" stopColor="#f3f8eb" />
        </linearGradient>
        <radialGradient id="sunGlow" cx="50%" cy="47%" r="45%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#f6fbff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="meadowGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9f0db" />
          <stop offset="48%" stopColor="#c0e8cc" />
          <stop offset="100%" stopColor="#a7dcc2" />
        </linearGradient>
      </defs>

      {/* Sky + luminous horizon mist */}
      <rect x="0" y="0" width="320" height="180" fill="url(#skyGrad)" />
      <rect x="0" y="0" width="320" height="168" fill="url(#sunGlow)" />

      {/* Organic puffy pastel pink-lavender clouds framing left & right */}
      <PixelPuffCloud x={24} y={24} scale={1.25} />
      <PixelPuffCloud x={68} y={56} scale={0.95} />
      <PixelPuffCloud x={14} y={78} scale={1.05} />
      <PixelPuffCloud x={294} y={26} scale={1.25} flip />
      <PixelPuffCloud x={252} y={58} scale={0.95} flip />
      <PixelPuffCloud x={304} y={82} scale={1.05} flip />

      {/* Delicate floating sky cloud wisps with ultra-slow ambient drift */}
      <g opacity="0.9" className="forest-cloud-drift">
        <rect x="108" y="20" width="28" height="4" fill="#ffffff" />
        <rect x="102" y="24" width="40" height="3" fill="#eff9ff" />
        <rect x="188" y="14" width="22" height="4" fill="#ffffff" />
        <rect x="182" y="18" width="34" height="3" fill="#fae7f7" />
        <rect x="144" y="42" width="24" height="3" fill="#ffffff" opacity="0.65" />
      </g>

      {/* Distant misty lavender hills */}
      <g opacity="0.56">
        <rect x="34" y="114" width="58" height="32" fill="#cac6ee" />
        <rect x="46" y="106" width="34" height="10" fill="#d1cef1" />
        <rect x="56" y="100" width="14" height="8" fill="#dbd8f5" />
        <rect x="206" y="110" width="76" height="36" fill="#c9c4ed" />
        <rect x="220" y="100" width="44" height="12" fill="#d3cff3" />
        <rect x="234" y="94" width="16" height="8" fill="#ddd9f6" />
      </g>

      {/* Soft distant pastel treeline silhouettes across center valley */}
      <g opacity="0.44">
        <PixelPineTree x={98} baseY={144} scale={0.46} variant="purple" />
        <PixelPineTree x={118} baseY={146} scale={0.36} variant="mint" />
        <PixelPineTree x={198} baseY={145} scale={0.42} variant="purple" />
        <PixelPineTree x={216} baseY={144} scale={0.48} variant="pink" />
      </g>

      {/* Pastel meadow floor */}
      <rect x="0" y="139" width="320" height="41" fill="url(#meadowGrad)" />
      <rect x="0" y="148" width="320" height="4" fill="#cdeed6" opacity="0.65" />
      <rect x="0" y="158" width="320" height="6" fill="#b4e3c6" opacity="0.7" />
      <rect x="0" y="169" width="320" height="11" fill="#a2d9be" opacity="0.78" />

      {/* Left Foreground Tree Cluster */}
      <PixelPineTree x={6} baseY={154} scale={0.86} variant="emerald" />
      <PixelPineTree x={28} baseY={160} scale={0.76} variant="purple" />
      <PixelPineTree x={56} baseY={164} scale={1.14} variant="teal" />
      <PixelPineTree x={82} baseY={158} scale={0.58} variant="purple" />
      <PixelPineTree x={98} baseY={162} scale={0.42} variant="pink" />
      <PixelPineTree x={14} baseY={168} scale={0.68} variant="mint" />

      {/* Right Foreground Tree Cluster */}
      <PixelPineTree x={244} baseY={156} scale={0.66} variant="pink" />
      <PixelPineTree x={262} baseY={160} scale={0.76} variant="purple" />
      <PixelPineTree x={288} baseY={164} scale={1.06} variant="teal" />
      <PixelPineTree x={314} baseY={160} scale={0.94} variant="emerald" />
      <PixelPineTree x={254} baseY={166} scale={0.54} variant="pink" />
      <PixelPineTree x={300} baseY={168} scale={0.56} variant="mint" />

      {/* Tiny pastel pixel wildflowers */}
      <g>
        <rect x="34" y="161" width="2" height="2" fill="#ff9ed2" />
        <rect x="46" y="166" width="2" height="2" fill="#fff59d" />
        <rect x="74" y="164" width="2" height="2" fill="#ffffff" />
        <rect x="94" y="169" width="2" height="2" fill="#f48fb1" />
        <rect x="130" y="159" width="2" height="2" fill="#ffffff" />
        <rect x="164" y="164" width="2" height="2" fill="#fff59d" />
        <rect x="194" y="160" width="2" height="2" fill="#f8a5d0" />
        <rect x="224" y="166" width="2" height="2" fill="#ffffff" />
        <rect x="270" y="168" width="2" height="2" fill="#ff9ed2" />
        <rect x="294" y="162" width="2" height="2" fill="#fff59d" />
      </g>
    </svg>
  </div>
);
