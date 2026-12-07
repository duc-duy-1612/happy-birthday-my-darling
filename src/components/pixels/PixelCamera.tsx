import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Pixel-art retro silver/gray camera with central dark lens, crescent gleam,
 * viewfinder bump, and top shutter button. Matches Hub slot 2.
 */
export const PixelCamera: React.FC<PixelSpriteProps> = ({ className, size = 120 }) => {
  const rows: string[] = [
    '........................',
    '........................',
    '......OOOOOOOOOO........',
    '.....OLLLLLLLLLLO.......',
    '....OLWWWWWWWWLLO..OO...',
    '..OOOLMMMMMMMMLLOOOOOO..',
    '.OLLLLLLLLLLLLLLLLLLLLO.',
    '.OLMMMMMMMMMMMMMMMMMMLO.',
    '.OMMMMMMMOOOOOOMMMMMMMO.',
    '.OMMMMMMOOLLLLOOOMMOOMO.',
    '.OMMMMMOLDDDDDDLOOMMMMO.',
    '.OMMMMOOLDWWDDDDLOMMMMO.',
    '.OMMMMOOLDWDDDDDLOMMMMO.',
    '.OMMMMOOLDDDDDDDLOMMMMO.',
    '.OMMMMMOLDDDDDDLOOMMMMO.',
    '.OMMMMMMOOLLLLOOOMMMMMO.',
    '.OMMMMMMMOOOOOOMMMMMMMO.',
    '.OLLLLLLLLLLLLLLLLLLLLO.',
    '.OSSSSSSSSSSSSSSSSSSSSO.',
    '..OOOOOOOOOOOOOOOOOOOO..',
    '........................',
    '........................',
  ];

  const palette: Record<string, string> = {
    O: '#18181b',
    W: '#f4f5f7',
    L: '#c7cbd1',
    M: '#91969f',
    S: '#70757e',
    D: '#222429',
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
