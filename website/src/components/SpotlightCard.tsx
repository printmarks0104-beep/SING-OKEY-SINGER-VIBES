'use client';

import { useState, type CSSProperties, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  glowRgb?: string;
  glowSecRgb?: string;
}

export function SpotlightCard({
  children,
  className = '',
  glowRgb = '153, 87, 255',
  glowSecRgb = '34, 211, 238',
}: SpotlightCardProps) {
  const [active, setActive] = useState(false);

  return (
    <div
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
        e.currentTarget.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
        if (!active) setActive(true);
      }}
      onPointerLeave={() => setActive(false)}
      style={
        {
          '--glow-rgb': glowRgb,
          '--glow-sec-rgb': glowSecRgb,
        } as CSSProperties
      }
      className={`spotlight-card ${active ? 'spotlight-active' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
