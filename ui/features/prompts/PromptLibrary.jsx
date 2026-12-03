import { lazy, Suspense, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { BookOpen, X } from 'lucide-react';
import './prompts.css';

const PromptBrowser = lazy(() => import('./PromptBrowser.jsx'));

export function PromptLibrary({ format, copy, label = 'Ideias e prompts', className = 'prompts-trigger' }) {
  const [open, setOpen] = useState(() => new URL(location.href).searchParams.get('prompts') === '1');
  function changeOpen(value) {
    setOpen(value);
    const url = new URL(location.href);
    if (!value && url.searchParams.has('prompts')) {
      url.searchParams.delete('prompts');
      history.replaceState(history.state, '', url);
    }
  }
  function copyAndClose(prompt) {
    changeOpen(false);
    return copy(prompt, 'Prompt copiado. Cole na conversa com a sua IA.');
  }
  return <Dialog.Root open={open} onOpenChange={changeOpen}>
    <Dialog.Trigger className={className}><BookOpen aria-hidden="true" />{label}</Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="prompts-overlay" />
      <Dialog.Content className="prompts-dialog" aria-describedby={undefined}>
        <header className="prompts-top"><Dialog.Title>Ideias e prompts</Dialog.Title>
          <Dialog.Close aria-label="Fechar biblioteca"><X aria-hidden="true" /></Dialog.Close></header>
        <Suspense fallback={<p role="status">Abrindo a biblioteca…</p>}>
          <PromptBrowser format={format} onCopy={copyAndClose} />
        </Suspense>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
