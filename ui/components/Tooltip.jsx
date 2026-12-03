// Copyright (c) 2026 Swami Malode. Adapted from Rare UI, https://rareui.com.
// See licenses/rare-ui.txt for the original license and attribution terms.
import { cloneElement, useEffect, useId, useRef, useState } from 'react';
import './tooltip.css';

const hoverDelay = 400;
let lastClosedAt = 0;

export default function Tooltip({ label, align = 'center', children }) {
  const id = useId();
  const timer = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => () => clearTimeout(timer.current), []);

  function show() {
    clearTimeout(timer.current);
    if (Date.now() - lastClosedAt < hoverDelay) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), hoverDelay);
  }

  function hide() {
    clearTimeout(timer.current);
    if (open) lastClosedAt = Date.now();
    setOpen(false);
  }

  return <span className="rare-tooltip" onPointerEnter={event => { if (event.pointerType !== 'touch') show(); }}
    onPointerLeave={hide} onFocus={show} onBlur={hide} onKeyDown={event => { if (event.key === 'Escape') hide(); }}>
    {cloneElement(children, { 'aria-describedby': [children.props['aria-describedby'], open && id].filter(Boolean).join(' ') || undefined })}
    {open && <span id={id} role="tooltip" className={'rare-tooltip-label ' + align}>{label}</span>}
  </span>;
}
