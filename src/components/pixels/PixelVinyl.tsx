import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Pixel-art vinyl record with stepped black rim, dark-charcoal disc,
 * diagonal sheen highlights, vibrant red center label, and white center hole.
 * Directly matches Hub slot 1 and Modal 1 spinning turntable.
 */
export const PixelVinyl: React.FC<PixelSpriteProps> = ({ className, size = 120 }) => {
  // 24x24 pixel matrix for a faithful stepped pixel disc
  const rows: string[] = [
    '........OOOOOOOO........',
    '.....OOODDDDDDDDOOO.....',
    '....ODDDDDDDSSDDDDDO....',
    '...ODDDDDDDSSSDDDDDDO...',
    '..ODDDDDDDSSSSSDDDDDDO..',
    '.ODDDDDDDDSSSSDDDDDDDDO.',
    '.ODDDDDDDDDSSDDDDDDDDDO.',
    '.ODDDDDDDDOOOODDDDDDDDO.',
    'ODDDDDDDORRRRRRODDDDDDDO',
    'ODDDDDDORRRRRRRRODDDDDDO',
    'ODDDDDDORRRWWRRRODDDDDDO',
    'ODDDDDDORRWWWWRRODDDDDDO',
    'ODDDDDDORRWWWWRRODDDDDDO',
    'ODDDDDDORRRWWRRRODDDDDDO',
    'ODDDDDDORRRRRRRRODDDDDDO',
    'ODDDDDDDORRRRRRODDDDDDDO',
    '.ODDDDDDDDOOOODDDDDDDDO.',
    '.ODDDDDDDSSDDDDDDDDDDDO.',
    '.ODDDDDDSSSSDDDDDDDDDDO.',
    '..ODDDDSSSSSDDDDDDDDDO..',
    '...ODDDSSSDDDDDDDDDDO...',
    '....ODDSSDDDDDDDDDDO....',
    '.....OOODDDDDDDDOOO.....',
    '........OOOOOOOO........',
  ];

  const palette: Record<string, string> = {
    O: '#141416',
    D: '#2f2f34',
    S: '#53545b',
    R: '#e31b1b',
    W: '#f7f5f0',
  };

  return (
    <svg
      viewBox="0 0 24 24"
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
