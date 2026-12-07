import React from 'react';

interface PixelStarProps {
  color: string;
  highlight?: string;
  size?: number;
  className?: string;
}

/**
 * Colorful glossy/pixel 5-point decorative star matching Modal 4 scattered stars.
 */
export const PixelStar: React.FC<PixelStarProps> = ({
  color,
  highlight = '#ffffff',
  size = 20,
  className,
}) => (
  <svg
    viewBox="0 0 11 11"
    width={size}
    height={size}
    className={className}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Star silhouette */}
    <rect x="5" y="0" width="1" height="11" fill={color} />
    <rect x="4" y="2" width="3" height="7" fill={color} />
    <rect x="0" y="4" width="11" height="2" fill={color} />
    <rect x="2" y="3" width="7" height="4" fill={color} />
    <rect x="2" y="7" width="2" height="3" fill={color} />
    <rect x="7" y="7" width="2" height="3" fill={color} />
    <rect x="1" y="9" width="2" height="2" fill={color} />
    <rect x="8" y="9" width="2" height="2" fill={color} />
    {/* Sparkle highlight */}
    <rect x="4" y="4" width="2" height="1" fill={highlight} opacity="0.7" />
    <rect x="5" y="3" width="1" height="2" fill={highlight} opacity="0.55" />
  </svg>
);
