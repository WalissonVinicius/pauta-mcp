import { BookOpen } from 'lucide-react';

// Interactive Hover Button, Magic UI (MIT). Both layers share one accessible label.
export default function GuideButton({ children, ...props }) {
  return <button type="button" className="guide-button" aria-label={children} {...props}>
    <span className="guide-idle" aria-hidden="true"><span className="guide-dot" /><span className="guide-caption">{children}</span><span className="guide-short">Guia</span></span>
    <span className="guide-active" aria-hidden="true"><BookOpen />{children}</span>
  </button>;
}
