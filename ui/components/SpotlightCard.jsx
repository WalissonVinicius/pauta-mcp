// Adapted from React Bits by David Haz. See NOTICE.md and licenses/react-bits.txt.
import React, { useRef } from 'react';
import './spotlight-card.css';

export default function SpotlightCard({
  children, className = '', spotlightColor = 'rgb(255 255 255 / 0.16)', style, ...props
}) {
  const divRef = useRef(null);

  function handleMouseMove(event) {
    const card = divRef.current;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
  }

  return (
    <div {...props} ref={divRef} onMouseMove={handleMouseMove}
      className={`card-spotlight ${className}`} style={{ '--spotlight-color': spotlightColor, ...style }}>
      {children}
    </div>
  );
}
