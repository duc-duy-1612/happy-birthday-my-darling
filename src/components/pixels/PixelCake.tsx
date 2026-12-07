import React from 'react';

interface PixelSpriteProps {
  className?: string;
  size?: number | string;
  blown?: boolean;
}

/**
 * Pixel-art birthday cake with white frosting, cocoa middle layer,
 * two red cherries, scalloped silver-white plate, and flickering candle flame
 * (or rising pixel smoke wisps when blown out).
 */
export const PixelCake: React.FC<PixelSpriteProps> = ({
  className,
  size = 112,
  blown = false,
}) => (
  <svg
    viewBox="0 0 28 28"
    width={size}
    height={size}
    className={className}
    shapeRendering="crispEdges"
    aria-hidden="true"
  >
    {/* Flickering candle flame OR rising pixel smoke wisps when blown out */}
    {blown ? (
      <g className="pixel-smoke">
        <rect x="13" y="4" width="2" height="1" fill="#4f4643" />
        <rect x="13" y="2" width="2" height="2" fill="#bdb6ae" className="smoke-puff smoke-puff--1" />
        <rect x="15" y="1" width="2" height="2" fill="#d6d0c8" className="smoke-puff smoke-puff--2" />
        <rect x="12" y="0" width="2" height="2" fill="#e5e0d8" className="smoke-puff smoke-puff--3" />
      </g>
    ) : (
      <g className="pixel-flame">
        <rect x="13" y="1" width="2" height="1" fill="#1e1715" />
        <rect x="12" y="2" width="1" height="3" fill="#1e1715" />
        <rect x="15" y="2" width="1" height="3" fill="#1e1715" />
        <rect x="13" y="2" width="2" height="1" fill="#ff702a" />
        <rect x="13" y="3" width="2" height="2" fill="#ffe14d" />
        <rect x="13" y="4" width="1" height="1" fill="#fff7b2" />
      </g>
    )}

    {/* Candle body */}
    <rect x="12" y="5" width="4" height="7" fill="#1e1715" />
    <rect x="13" y="6" width="2" height="6" fill="#fffdf7" />
    <rect x="14" y="6" width="1" height="6" fill="#e8e2d5" />
    <rect x="13" y="8" width="2" height="1" fill="#f3c68c" />

    {/* Left & Right red cherries */}
    <rect x="8" y="10" width="4" height="4" fill="#1e1715" />
    <rect x="9" y="11" width="2" height="2" fill="#d91e2a" />
    <rect x="9" y="11" width="1" height="1" fill="#ff6670" />

    <rect x="16" y="10" width="4" height="4" fill="#1e1715" />
    <rect x="17" y="11" width="2" height="2" fill="#d91e2a" />
    <rect x="17" y="11" width="1" height="1" fill="#ff6670" />

    {/* Cake top frosting outline */}
    <rect x="6" y="12" width="16" height="1" fill="#1e1715" />
    <rect x="5" y="13" width="1" height="9" fill="#1e1715" />
    <rect x="22" y="13" width="1" height="9" fill="#1e1715" />

    {/* White frosting top */}
    <rect x="6" y="13" width="16" height="2" fill="#fffdf8" />
    <rect x="6" y="15" width="16" height="1" fill="#f2ece0" />
    {/* Frosting drips */}
    <rect x="7" y="16" width="2" height="1" fill="#fffdf8" />
    <rect x="12" y="16" width="3" height="2" fill="#fffdf8" />
    <rect x="18" y="16" width="2" height="1" fill="#fffdf8" />

    {/* Cake sponge upper */}
    <rect x="6" y="16" width="1" height="2" fill="#f3ebd8" />
    <rect x="9" y="16" width="3" height="2" fill="#f3ebd8" />
    <rect x="15" y="16" width="3" height="2" fill="#f3ebd8" />
    <rect x="20" y="16" width="2" height="2" fill="#e4d8c0" />
    <rect x="7" y="17" width="2" height="1" fill="#f3ebd8" />
    <rect x="18" y="17" width="2" height="1" fill="#e4d8c0" />

    {/* Chocolate / caramel middle cream layer */}
    <rect x="6" y="18" width="16" height="2" fill="#8b4d2e" />
    <rect x="6" y="18" width="14" height="1" fill="#a8633e" />

    {/* Cake sponge lower */}
    <rect x="6" y="20" width="16" height="2" fill="#f5eedd" />
    <rect x="19" y="20" width="3" height="2" fill="#e2d5bc" />

    {/* Cake bottom border */}
    <rect x="6" y="22" width="16" height="1" fill="#1e1715" />

    {/* Scalloped plate */}
    <rect x="3" y="21" width="2" height="1" fill="#1e1715" />
    <rect x="23" y="21" width="2" height="1" fill="#1e1715" />
    <rect x="2" y="22" width="1" height="2" fill="#1e1715" />
    <rect x="25" y="22" width="1" height="2" fill="#1e1715" />
    <rect x="3" y="22" width="3" height="2" fill="#ffffff" />
    <rect x="22" y="22" width="3" height="2" fill="#dcd9d2" />
    <rect x="4" y="23" width="20" height="2" fill="#f5f3ee" />
    <rect x="6" y="24" width="16" height="1" fill="#cbc7be" />
    <rect x="3" y="24" width="3" height="1" fill="#1e1715" />
    <rect x="22" y="24" width="3" height="1" fill="#1e1715" />
    <rect x="6" y="25" width="16" height="1" fill="#1e1715" />
  </svg>
);
