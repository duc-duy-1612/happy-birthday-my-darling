import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Pixel-art sky-blue mystery '?' block with corner rivets, beveled highlight/shadow,
 * and crisp outlined white '?' glyph. Matches Hub slot 4.
 */
export const PixelQuestionBlock: React.FC<PixelSpriteProps> = ({ className, size = 120 }) => {
  const rows: string[] = [
    '.OOOOOOOOOOOOOOOOOOOOOO.',
    'OHHHHHHHHHHHHHHHHHHHHHHO',
    'OHOBBBBBBBBBBBBBBBBBBOHO',
    'OHBBBBBBBBBBBBBBBBBBBBDO',
    'OHBBBBBBBOOOOOOOBBBBBBDO',
    'OHBBBBBBOOWWWWWWOOBBBBDO',
    'OHBBBBBOWWWWWWWWWOBBBBDO',
    'OHBBBBBOWWWOOOWWWOBBBBDO',
    'OHBBBBBOWWOBBBOWWOBBBBDO',
    'OHBBBBBBBOOBBBOWWOBBBBDO',
    'OHBBBBBBBBBBBOWWOBBBBBDO',
    'OHBBBBBBBBBBOWWWOBBBBBDO',
    'OHBBBBBBBBBOWWWOBBBBBBDO',
    'OHBBBBBBBBBOWWOBBBBBBBDO',
    'OHBBBBBBBBBOOOOBBBBBBBDO',
    'OHBBBBBBBBBBBBBBBBBBBBDO',
    'OHBBBBBBBBBBOOOBBBBBBBDO',
    'OHBBBBBBBBBOWWOBBBBBBBDO',
    'OHBBBBBBBBBOWWOBBBBBBBDO',
    'OHOBBBBBBBBBOOOBBBBBBOHO',
    'ODDDDDDDDDDDDDDDDDDDDDDO',
    '.OOOOOOOOOOOOOOOOOOOOOO.',
  ];

  const palette: Record<string, string> = {
    O: '#17202b',
    H: '#8ee0ff',
    B: '#4dbbe8',
    D: '#2a85b8',
    W: '#ffffff',
  };

  return (
    <svg
      viewBox="0 0 24 22"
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
