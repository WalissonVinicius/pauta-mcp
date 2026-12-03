import { useReducedMotion } from 'motion/react';
import { Highlight } from './upstream.tsx';
import './highlight.css';

export default function PautaHighlight({ children }) {
  if (useReducedMotion()) return <span className="pauta-highlight">{children}</span>;
  return <Highlight className="pauta-highlight">{children}</Highlight>;
}
