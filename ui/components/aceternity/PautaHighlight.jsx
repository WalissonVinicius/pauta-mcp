import { lazy, Suspense } from 'react';
import { useReducedMotion } from 'motion/react';
import './highlight.css';

const Highlight = lazy(() => import('./upstream.tsx').then(module => ({ default: module.Highlight })));

export default function PautaHighlight({ children }) {
  const fallback = <span className="pauta-highlight">{children}</span>;
  if (useReducedMotion()) return fallback;
  return <Suspense fallback={fallback}><Highlight className="pauta-highlight">{children}</Highlight></Suspense>;
}
