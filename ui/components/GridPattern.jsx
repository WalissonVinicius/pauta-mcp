// Adapted from Magic UI. See NOTICE.md and licenses/magic-ui.txt.
import React, { useId } from 'react';
import './grid-pattern.css';

export function GridPattern({
  width = 40, height = 40, x = -1, y = -1, strokeDasharray = '0', squares, className = '', ...props
}) {
  const id = useId();
  return (
    <svg aria-hidden="true" focusable="false" className={`pauta-grid-pattern ${className}`} {...props}>
      <defs>
        <pattern id={id} width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
          <path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray={strokeDasharray} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {squares && (
        <svg x={x} y={y} overflow="visible">
          {squares.map(([column, row]) => (
            <rect strokeWidth="0" key={`${column}-${row}`}
              width={width - 1} height={height - 1} x={column * width + 1} y={row * height + 1} />
          ))}
        </svg>
      )}
    </svg>
  );
}
