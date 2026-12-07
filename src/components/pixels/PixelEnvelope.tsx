import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Pixel-art pastel pink opened envelope with a lined white letter peeking out.
 * Matches Hub slot 3.
 */
export const PixelEnvelope: React.FC<PixelSpriteProps> = ({ className, size = 120 }) => {
  const rows: string[] = [
    '..........OOOO..........',
    '.........OPPPPO.........',
    '........OPPPPPPO........',
    '......OOOWWWWWWO........',
    '.....OWWWWWWWWWWO.......',
    '....OOWWGGGGGGWWOO......',
    '...OPOWWWWWWWWWWO.O.....',
    '..OPPOWWGGGGGGWWOPO.....',
    '.OPPPOWWWWWWWWWWOPPO....',
    '.O.PPOWWGGGGGGWWOP.O....',
    '.O..POWWWWWWWWWWOP.O....',
    '.OP..OWWGGGGGGWWOP.O....',
    '.OPP..OWWWWWWWWO..PO....',
    '.OPPP..OOOOOOOO..PPO....',
    '.OPPPPO........OPPPO....',
    '.OPPPOPPPPPPPPPPOPPO....',
    '.OPPOPPPPPPPPPPPPOPO....',
    '.OPOPPPPPPPPPPPPPOPO....',
    '.OOPPPPPPPPPPPPPPPPO....',
    '.OSSSSSSSSSSSSSSSSSO....',
    '.OOOOOOOOOOOOOOOOOOO....',
  ];

  const palette: Record<string, string> = {
    O: '#1a1519',
    P: '#f4d3ea',
    S: '#dfb5d2',
    W: '#fbfaf7',
    G: '#a5a0a6',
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
