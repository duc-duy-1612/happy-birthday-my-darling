import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
}

/**
 * Crisp pixel-art Tulip Bouquet:
 * 5 iconic cup-shaped tulip blooms with 3-point petal crowns (pastel pink, rose,
 * coral-blush, and cream-white highlights), long slender green tulip leaves & stems,
 * wrapped in warm tan kraft paper tied with a soft pink satin bow.
 */
export const PixelBouquet: React.FC<PixelSpriteProps> = ({ className, size = 220 }) => {
  // 36x42 pixel matrix — every tulip has the unmistakable cup + 3-point tulip crown!
  const rows: string[] = [
    '................O..O..O.............',
    '...............OHOOPOOMO............',
    '..............OHHPPPPMMMO...........',
    '..............OHHPPPPPMMO...........',
    '......O..O..O.OHHPPPPPMMO.O..O..O...',
    '.....OWOOCOOQ..OHPPPPPMO.OHOOPOOMO..',
    '....OWWCCCCQQO..OPPPPMO.OHHPPPPMMMO.',
    '....OWWCCCCCQO...OOOOO..OHHPPPPPMMO.',
    '....OWWCCCCCQO....OGG...OHHPPPPPMMO.',
    '.....OWCCCCQO..O..OGGO...OHPPPPPMO..',
    '..O...OCCCCO..OHOOPOOMO...OPPPPMO...',
    '.OGO...OOOO..OHHPPPPMMMO...OOOOO.O..',
    '.OGLO...GGO..OHHPPPPPMMO...OGG..OGO.',
    '..OGLO..GGO..OHHPPPPPMMO..OGGO.OLGO.',
    '..OGELO.GGO...OHPPPPPMO...OGG.OLEGO.',
    '...OGELOGGO.O..OPPPPMO.O..OGGOLEGO..',
    '...OGGELGGOOWO..OOOOO.OHOOGGOGLEGO..',
    '....OGGELGOWWCO..OGG.OHHPOGGOLEGO...',
    '....OGGGEGOWWCQO.OGGOHHPMOGGOLEGO...',
    '.....OGGGEOWCCQO.OGGOHPMMOGOLEGO....',
    '.....TTGGGOWCCQO.OGG.OPMOOGOEGT.....',
    '....TTTTGG.OOOO..OGG..OO.GGTTTTT....',
    '...TTTTTTGG.OGG..OGG..GG.GGTTTTTT...',
    '...TTTTTTTGGOGGO.OGG.OGGGGTTTTTTT...',
    '....TTTTTTTGGGGGGOGGGGGGGTTTTTTT....',
    '.....TTTTTTKTTGGGGGGGGGTTKTTTTT.....',
    '.....TTTTTTKTTTTTTTTTTTTTKTTTTT.....',
    '......TTTTKKTTTTTTTTTTTTTKKTTT......',
    '.......TTTKKTTTTTTTTTTTTKKTTT.......',
    '........TTKKTTTTTTTTTTTTKKTT........',
    '........BBBBBBBBBBBBBBBBBBBB........',
    '.......BBBBBRRRRRRRRRRRRBBBBB.......',
    '......BBBBRRRHHHHHHHHHRRRBBBBB......',
    '......BBBRRRRBBBBBBBBBRRRRBBBB......',
    '.......BBBBRRBBTTTTTTBBRRBBBB.......',
    '........BBBRBTTTTTTTTTTBRBBB........',
    '........BBBR.TTTTKKTTTT.RBBB........',
    '.........BBB.TTTTKKTTTT.BBB.........',
    '.........BB...TTTKKTTT...BB.........',
    '..............TTTKKTTT..............',
    '...............TTTTTT...............',
    '................TTTT................',
  ];

  const palette: Record<string, string> = {
    // Soft deep plum-brown pixel outline for clean crisp storybook readability
    O: '#3a242c',
    // Pink tulip tones (highlight / mid / deep rose)
    H: '#ffc2df',
    P: '#f46ca8',
    M: '#d43f82',
    // Blush-coral / peach-pink tulip tones for lovely bouquet depth
    W: '#ffe4ef',
    C: '#ff96be',
    Q: '#e45c92',
    // Slender tulip stems & pointed leaves
    G: '#256b3f',
    E: '#3ca158',
    L: '#63cc78',
    // Kraft paper wrap & shadow folds
    T: '#e6caa3',
    K: '#bf9b6f',
    // Pink satin ribbon bow & tails
    B: '#bf1f79',
    R: '#f24ca5',
  };

  return (
    <svg
      viewBox="0 0 36 42"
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
