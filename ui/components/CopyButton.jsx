// Adapted from harshjdhv/componentry. See licenses/componentry.txt.
import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyButton({ onCopy, label = 'Copiar texto', ...props }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; clearTimeout(timer.current); };
  }, []);

  async function handleCopy() {
    const success = await onCopy();
    if (!mounted.current) return;
    clearTimeout(timer.current);
    setCopied(Boolean(success));
    if (success) timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return <button type="button" {...props} onClick={handleCopy}>
    {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
    {copied ? 'Copiado' : label}
  </button>;
}
