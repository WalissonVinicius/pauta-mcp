// Adapted from React Bits by David Haz. See NOTICE.md and licenses/react-bits.txt.
import React from 'react';
import './star-border.css';

export default function StarBorder({
  as: Component = 'button', className = '', color = 'white', speed = '6s', thickness = 1,
  backgroundColor, textColor, borderColor, children, style, ...props
}) {
  const glow = { background: `radial-gradient(circle, ${color}, transparent 10%)`, animationDuration: speed };
  return (
    <Component {...(Component === 'button' ? { type: 'button' } : {})} {...props}
      className={`star-border-container ${className}`}
      style={{ '--pauta-star-thickness': `${thickness}px`, ...style }}>
      <span aria-hidden="true" className="star-border-bottom" style={glow} />
      <span aria-hidden="true" className="star-border-top" style={glow} />
      <span className="star-border-content" style={{ backgroundColor, color: textColor, borderColor }}>
        {children}
      </span>
    </Component>
  );
}
