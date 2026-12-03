// Animated Circular Progress Bar, Magic UI (MIT). See NOTICE.md.
import React from 'react';

const circle = 2 * Math.PI * 45;

export default function DraftBudget({ count, limit }) {
  const fraction = Math.min(count / limit, 1);
  return <span className={'draft-budget' + (count > limit ? ' over' : '')}>
    <svg aria-hidden="true" focusable="false" viewBox="0 0 100 100" fill="none" strokeWidth="10">
      <circle cx="50" cy="50" r="45" stroke="var(--budget-track)" />
      <circle cx="50" cy="50" r="45" transform="rotate(-90 50 50)" stroke="currentColor"
        strokeDasharray={circle} strokeDashoffset={circle * (1 - fraction)} strokeLinecap="round" />
    </svg>
    <span id="text-count">{count.toLocaleString('pt-BR')} / {limit.toLocaleString('pt-BR')} caracteres</span>
  </span>;
}
