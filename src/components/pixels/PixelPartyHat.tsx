import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Pixel-art yellow confetti party hat with crisp dark outline and pom-pom tip.
 * Matches Modal 4 (SurpriseModal) tilted hat on top-right of circular portrait.
 */
export const PixelPartyHat: React.FC<PixelSpriteProps> = ({ className, size = 96 }) => {
  const rows: string[] = [
    '.........OOO........',
    '........OYYYO.......',
    '........OYWYO.......',
    '.........OOO........',
    '........OYYYO.......',
    '.......OYYPYYO......',
    '.......OYYYYYO......',
    '......OYYBYYYYO.....',
    '......OYYYYYKYO.....',
    '.....OYYCYYYYYYO....',
    '.....OYYYYPYYYYO....',
    '....OYYYYYYYYBYYO...',
    '....OYYKYYYYYYYYO...',
    '...OYYYYYCYYYYYYYO..',
    '...OYYPYYYYYYKYYYO..',
    '..OYYYYYYBYYYYYYYYO.',
    '..OYYYYYYYYYPYYYYYO.',
    '.OYYKYYYYYYYYYYCYYYO',
    '.OSSSSSSSSSSSSSSSSSO',
    '.OOOOOOOOOOOOOOOOOOO',
  ];

  const palette: Record<string, string> = {
    O: '#1d1815',
    Y: '#f9e34c',
    W: '#fff9b8',
    S: '#e4bd28',
    P: '#f472b6',
    B: '#60a5fa',
    C: '#34d399',
    K: '#fb923c',
  };

  return (
    <svg
      viewBox="0 0 20 20"
      width={size}
      height={size}
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {rows.map((row, y) =>
        row.split('').map((cell, x) => {
          const fill = palette[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        }),
      )}
    </svg>
  );
};
