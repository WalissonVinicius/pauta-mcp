import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Button, CloseButton, Input, Popover, PopoverButton, PopoverPanel, Textarea } from '@headlessui/react';
import * as Dialog from '@radix-ui/react-dialog';
import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { useReducedMotion } from 'motion/react';
import {
  ArrowLeft, ArrowUpRight, BookOpen, BriefcaseBusiness, Check, ChevronDown, CircleHelp, ClipboardPaste,
  Copy, FileText, FolderOpen, GalleryHorizontalEnd, Image as ImageIcon, Lightbulb, LockKeyhole, Monitor,
  Smartphone, Trash2, Type, UserRound, X,
} from 'lucide-react';
import SpotlightCard from './components/SpotlightCard.jsx';
import StarBorder from './components/StarBorder.jsx';
import BlurText from './components/BlurText.jsx';
import { GridPattern } from './components/GridPattern.jsx';
import PaperSurface from './components/PaperSurface.jsx';
import { CopyButton } from './components/CopyButton.jsx';
import Tooltip from './components/Tooltip.jsx';
import PautaHighlight from './components/aceternity/PautaHighlight.jsx';
import DraftBudget from './components/DraftBudget.jsx';
import DevicePreview from './components/DevicePreview.jsx';
import Workshop from './features/Workshop.jsx';
import RevisionTools from './features/RevisionTools.jsx';
import Trails from './features/trails/Trails.jsx';
import GuideButton from './components/GuideButton.jsx';
import { PromptLibrary } from './features/prompts/PromptLibrary.jsx';
import { guides } from '../supabase/functions/pauta-api/mcp.js';
import { MCP_URL } from '../web/config.js';
import brand from '../web/assets/mark.svg';
import notebook from '../web/assets/pauta-book.svg';

const repo = 'https://github.com/WalissonVinicius/pauta-mcp';
const BorderBeam = lazy(() => import('border-beam').then(module => ({ default: module.BorderBeam })));
const EmptyPostSkeleton = lazy(() => import('./components/skullet/EmptyPostSkeleton.jsx'));
const VisualStudio = lazy(() => import('./features/visual/VisualStudio.jsx'));
const draftKey = 'pauta.draft.v1';
const limit = 3000;
const formats = [
  { key: 'imagem', label: 'Imagem', icon: ImageIcon },
  { key: 'carrossel', label: 'Carrossel', icon: GalleryHorizontalEnd },
  { key: 'texto', label: 'Texto', icon: Type },
];

function initialFormat() {
  if (/^#(?:p=|editor$|roteiro$)/.test(location.hash)) return 'texto';
  const requested = new URLSearchParams(location.search).get('formato');
  if (formats.some(item => item.key === requested)) return requested;
  return 'inicio';
}
const topics = {
  projeto: { name: 'Projeto', title: 'Conte um projeto', icon: FolderOpen },
  aprendizado: { name: 'Aprendizado', title: 'Conte um aprendizado', icon: Lightbulb },
  oportunidade: { name: 'Oportunidade', title: 'Apresente uma oportunidade', icon: BriefcaseBusiness },
};

function readSavedDraft() {
  try { return { text: localStorage.getItem(draftKey) || '', writable: true }; }
  catch { return { text: '', writable: false }; }
}

function decodeReview(encoded) {
  if (encoded.length > 70000 || !/^[A-Za-z0-9_-]+$/.test(encoded)) throw new Error('invalid');
  const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  const draft = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  if (typeof draft?.text !== 'string' || !draft.text.trim() || [...draft.text].length > limit) throw new Error('invalid');
  return draft.text;
}

function instructions(kind) {
  return [
    'Quero escrever um post para meu perfil no LinkedIn em português do Brasil.',
    'Roteiro escolhido: ' + kind + '.',
    'Faça uma pergunta por vez. Aproveite o que eu já contei e preserve meu jeito de falar.',
    ...guides[kind].questions.map((question, index) => (index + 1) + '. ' + question),
    'Monte um rascunho com até 3.000 caracteres usando os fatos que eu trouxer. Mostre o texto para eu revisar.',
    'Se você tiver o conector MCP do Pauta, use prepare_review com o texto aprovado e me devolva o link. Caso contrário, entregue o texto pronto para copiar.',
    'Guia: ' + repo,
  ].join('\n');
}

function Brief({ kind, setKind, copy }) {
  const topic = topics[kind];
  return <section id="roteiro" className="brief-zone" aria-labelledby="brief-heading">
    <div className="brief wrap">
    <div className="brief-copy">
      <h2 id="brief-heading"><BlurText text="Roteiro de escrita" /></h2>
      <p>Responda às três perguntas aqui ou leve o roteiro para a sua IA.</p>
      <ToggleGroup.Root type="single" value={kind} onValueChange={value => value && setKind(value)}
        aria-label="Escolha um roteiro" className="topics">
        {Object.entries(topics).map(([key, item]) => <ToggleGroup.Item key={key} value={key} data-kind={key}>
          <item.icon aria-hidden="true" />{item.name}
        </ToggleGroup.Item>)}
      </ToggleGroup.Root>
      <div className="brief-actions">
        <Workshop kind={kind} copy={copy} />
        <StarBorder id="copy-instructions" type="button" color="#ffbc93"
          onClick={() => copy(instructions(kind), 'Roteiro copiado. Cole na conversa com a sua IA.')}>
          <Copy aria-hidden="true" /> Copiar para minha IA
        </StarBorder>
      </div>
    </div>
    <SpotlightCard className="brief-stage" spotlightColor="rgba(255, 168, 120, 0.15)">
      <PaperSurface />
      <div className="sheet-stack">
        <div className="prompt-sheet" key={kind}>
          <div className="sheet-heading">
            <h3>{topic.title}</h3>
            <img className="book-mascot" src={notebook} alt="" width="58" height="58" />
          </div>
          <ol className="questions">{guides[kind].questions.map(question => <li key={question}><span>{question}</span></li>)}</ol>
        </div>
      </div>
    </SpotlightCard>
    </div>
  </section>;
}

function PostPreview({ text }) {
  const [view, setView] = useState('desktop');
  return <section className="preview-area" aria-labelledby="preview-title">
    <header className="section-head">
      <h2 id="preview-title">Prévia do post</h2>
      <ToggleGroup.Root type="single" aria-label="Largura da prévia" value={view}
        onValueChange={value => value && setView(value)} className="view-modes">
        <Tooltip label="Computador"><ToggleGroup.Item value="desktop" data-view="desktop" aria-label="Prévia de computador"><Monitor /></ToggleGroup.Item></Tooltip>
        <Tooltip label="Celular" align="end"><ToggleGroup.Item value="mobile" data-view="mobile" aria-label="Prévia de celular"><Smartphone /></ToggleGroup.Item></Tooltip>
      </ToggleGroup.Root>
    </header>
    <div className="proof-stage">
      <GridPattern width={13} height={13} className="preview-grid" />
      <DevicePreview mode={view}>
      <article className={'post ' + view} id="preview">
        <header className="post-head">
          <span className="avatar" aria-hidden="true"><UserRound /></span>
          <div><strong>Seu perfil</strong><span>Prévia ilustrativa</span></div>
          <span className="network">LinkedIn</span>
        </header>
        {text.trim() ? <p id="preview-text" dir="auto">{text}</p> :
          <div id="empty-preview" className="preview-empty">
            <div className="skeleton-space"><Suspense fallback={null}><EmptyPostSkeleton /></Suspense></div>
            <p>Seu texto aparece aqui.</p>
          </div>}
      </article>
      </DevicePreview>
    </div>
  </section>;
}

const dialogContent = {
  agent: ['Guia do agente', <>Use o Pauta com <PautaHighlight>sua IA</PautaHighlight> para preparar o material que você vai editar.</>],
  privacy: ['Arquivos e rascunhos', 'As imagens, as páginas do carrossel e o rascunho de texto são editados no seu navegador.'],
  discard: ['Descartar o rascunho?', 'O texto salvo neste navegador será apagado.'],
  import: ['Abrir outro rascunho?', 'Você já tem um texto salvo. Copie o atual antes de substituí-lo se quiser guardar os dois.'],
  manual: ['Copiar manualmente', 'Seu navegador bloqueou a cópia. Selecione o conteúdo e use a opção Copiar do seu dispositivo.'],
};

function AgentEndpoint() {
  const [highlight, setHighlight] = useState(true);
  const reduced = useReducedMotion();
  useEffect(() => {
    const timeout = setTimeout(() => setHighlight(false), 1650);
    return () => clearTimeout(timeout);
  }, []);
  return <div className="endpoint">
    <label htmlFor="mcp-address">Endereço do conector MCP</label>
    <div className="endpoint-field">
      <Input id="mcp-address" readOnly value={MCP_URL} onFocus={event => event.target.select()} />
      {highlight && !reduced && <Suspense fallback={null}>
        <BorderBeam className="endpoint-beam" size="sm" theme="light" colorVariant="ocean"
          staticColors strength={.65} duration={1.5} borderRadius={6} aria-hidden="true"><span /></BorderBeam>
      </Suspense>}
    </div>
  </div>;
}

export default function App() {
  const [format, setFormat] = useState(initialFormat);
  const [animationsPaused, setAnimationsPaused] = useState(false);
  const [visualFormat, setVisualFormat] = useState(() => ['imagem', 'carrossel'].includes(format) ? format : null);
  const [saved] = useState(readSavedDraft);
  const [text, setText] = useState(saved.text);
  const [writable, setWritable] = useState(saved.writable);
  const [kind, setKind] = useState('projeto');
  const [message, setMessage] = useState('');
  const [modal, setModal] = useState(null);
  const [pending, setPending] = useState('');
  const [manual, setManual] = useState('');
  const [received, setReceived] = useState(false);
  const editor = useRef(null);
  const previousFocus = useRef(null);
  const currentText = useRef(text);
  const count = [...text].length;
  const words = text.match(/\S+/g)?.length ?? 0;
  const tooLong = count > limit;

  function chooseFormat(next) {
    if (!next) return;
    setFormat(next);
    if (['imagem', 'carrossel'].includes(next)) setVisualFormat(next);
    setMessage('');
    const url = new URL(location.href);
    if (next === 'inicio') url.searchParams.delete('formato');
    else url.searchParams.set('formato', next);
    url.searchParams.delete('prompts');
    url.hash = '';
    history.replaceState(history.state, '', url);
  }

  function followTrail(event, next) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    chooseFormat(next);
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      document.getElementById(next === 'inicio' ? 'trilhas' : 'studio-title')?.focus({ preventScroll: true });
    });
  }

  function updateText(value) {
    currentText.current = value;
    setText(value);
    try {
      if (value) localStorage.setItem(draftKey, value);
      else localStorage.removeItem(draftKey);
      setWritable(true);
    } catch { setWritable(false); }
  }

  function showModal(name) {
    previousFocus.current = document.activeElement;
    setModal(name);
  }

  function acceptDraft(value) {
    updateText(value);
    setReceived(true);
    setMessage('');
    requestAnimationFrame(() => {
      document.getElementById('editor')?.scrollIntoView({ block: 'start' });
      editor.current?.focus({ preventScroll: true });
    });
  }

  useEffect(() => {
    function importFromURL() {
      if (!location.hash.startsWith('#p=')) return;
      setFormat('texto');
      const url = new URL(location.href);
      url.searchParams.set('formato', 'texto');
      url.hash = '';
      try {
        const draft = decodeReview(location.hash.slice(3));
        if (currentText.current && currentText.current !== draft) {
          setPending(draft);
          showModal('import');
        } else acceptDraft(draft);
      } catch { setMessage('Este link de revisão é inválido. Peça um novo link à sua IA ou cole o texto no editor.'); }
      history.replaceState(history.state, '', url);
    }
    importFromURL();
    window.addEventListener('hashchange', importFromURL);
    return () => window.removeEventListener('hashchange', importFromURL);
  }, []);

  async function copy(value, success) {
    try {
      await navigator.clipboard.writeText(value);
      setMessage(success);
      return true;
    } catch {
      setManual(value);
      showModal('manual');
      return false;
    }
  }

  async function pasteDraft() {
    try {
      const value = await navigator.clipboard.readText();
      if (currentText.current) return;
      if (value.trim()) updateText(value);
      setMessage(value.trim() ? 'Rascunho colado no editor.' : 'A área de transferência está vazia.');
    } catch {
      setMessage('Cole diretamente no campo de texto pelo menu do dispositivo ou com o atalho de colar.');
    }
    editor.current?.focus();
  }

  function close() { setModal(null); setPending(''); }
  return <>
    <a className="skip-link" href={format === 'inicio' ? '#trilhas' : format === 'texto' ? '#editor' : '#editor-visual'}>{format === 'inicio' ? 'Ir às trilhas' : 'Ir ao editor'}</a>
    <header className="masthead">
      <div className="nav wrap">
        <a className="brand" href="./" onClick={event => followTrail(event, 'inicio')} aria-label="Pauta, início"><img src={brand} alt="" width="32" height="32" />Pauta</a>
        <nav aria-label="Navegação principal">
          {format === 'inicio' ? <>
            <Popover className="tool-menu">
              <PopoverButton className="quiet tool-menu-trigger">Editores<ChevronDown aria-hidden="true" /></PopoverButton>
              <PopoverPanel className="tool-menu-panel">
                {formats.map(({ key, label, icon: Icon }) =>
                  <CloseButton as="a" href={'?formato=' + key} key={key} onClick={event => followTrail(event, key)}>
                    <Icon aria-hidden="true" />{label}
                  </CloseButton>)}
              </PopoverPanel>
            </Popover>
            <a className="nav-demo" href="#demonstracao">Ver o fluxo</a>
            <a className="nav-publish" href="#publicar">Como publicar</a>
          </> : <PromptLibrary format={format} copy={copy} />}
        </nav>
      </div>
    </header>
    <main className="studio-shell">
      {format === 'inicio' && <Trails chooseFormat={followTrail} copy={copy} paused={animationsPaused}
        toggleMotion={() => setAnimationsPaused(value => !value)} />}
      <section className="studio-shell-body" aria-labelledby="studio-title" hidden={format === 'inicio'}>
      {format !== 'inicio' && <header className="studio-toolbar wrap">
        <div className="studio-trail-title">
          <a href="./" onClick={event => followTrail(event, 'inicio')}><ArrowLeft aria-hidden="true" />Voltar aos formatos</a>
          <h1 id="studio-title" tabIndex={-1}>{formats.find(item => item.key === format)?.label}</h1>
        </div>
        <ToggleGroup.Root className="format-switch" type="single" value={format} onValueChange={chooseFormat} aria-label="Formato da publicação">
          {formats.map(({ key, label, icon: Icon }) =>
            <ToggleGroup.Item key={key} value={key} data-format={key}>
              <Icon aria-hidden="true" />{label}
            </ToggleGroup.Item>)}
        </ToggleGroup.Root>
      </header>}
      <div id="editor-visual" className="visual-workspace wrap" hidden={format === 'texto' || format === 'inicio'} tabIndex="-1">
        {visualFormat && <Suspense fallback={<p className="visual-loading" role="status">Abrindo editor…</p>}>
          <VisualStudio format={visualFormat} copy={copy} />
        </Suspense>}
      </div>
      {format === 'texto' && <div className="text-workspace">
      <div className="workspace-wrap">
        <div id="editor" className="workspace wrap" tabIndex="-1">
          <section className="editor-area" aria-labelledby="draft-title">
            <header className="section-head">
              <h2 id="draft-title"><label htmlFor="post-text">Mesa de edição</label></h2>
              <span className="save-state" id="save-state">{writable && text ? <Check aria-hidden="true" /> : <FileText aria-hidden="true" />}
                {!writable ? 'Somente nesta tela' : text ? 'Salvo neste navegador' : 'Neste navegador'}
              </span>
            </header>
            {received && <p className="received-note" role="status"><Check aria-hidden="true" />Rascunho recebido da sua IA. Revise à vontade.</p>}
            <div className={'editor-paper' + (tooLong ? ' over-limit' : '')}>
              <Textarea ref={editor} id="post-text" spellCheck value={text} aria-invalid={tooLong}
                aria-describedby="text-count text-error" placeholder="Escreva a primeira linha ou cole o que preparou com sua IA…"
                onChange={event => { updateText(event.target.value); setMessage(''); }} />
              <div className="editor-meta">
                {text ? <span className="words">{words.toLocaleString('pt-BR')} {words === 1 ? 'palavra' : 'palavras'}</span> :
                  <Button id="paste-draft" className="paste-draft" onClick={pasteDraft}><ClipboardPaste aria-hidden="true" />Colar rascunho</Button>}
                <DraftBudget count={count} limit={limit} />
              </div>
            </div>
            <p id="text-error" className="field-error" hidden={!tooLong}>Encurte o texto para até 3.000 caracteres.</p>
            <RevisionTools text={text} copy={copy} />
            <div className="editor-actions">
              <CopyButton id="copy" className="primary" disabled={!text.trim() || tooLong} onCopy={() => copy(text, 'Texto copiado. Cole o rascunho no LinkedIn para publicar.')} />
              <a id="linkedin-open" className="secondary" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">Abrir LinkedIn<ArrowUpRight aria-hidden="true" /></a>
              <Button id="discard" className="quiet discard" aria-label="Descartar rascunho" title="Descartar rascunho" disabled={!text} onClick={() => showModal('discard')}><Trash2 aria-hidden="true" /></Button>
            </div>
          </section>
          <PostPreview text={text} />
        </div>
      </div>
      <Brief kind={kind} setKind={setKind} copy={copy} />
      </div>}
      </section>
    </main>
    <footer className="site-footer">
      <div className="footer wrap">
        <div className="footer-brand"><img src={brand} width="28" height="28" alt="" /><strong>Pauta</strong></div>
        <div className="footer-links">
          <Button id="privacy-open" className="quiet" onClick={() => showModal('privacy')}><LockKeyhole aria-hidden="true" />Privacidade dos arquivos</Button>
          {format !== 'inicio' && <a href="./#publicar">Como publicar</a>}
          <GuideButton id="agent-open" onClick={() => showModal('agent')}>Guia do agente</GuideButton>
          <a href={repo} target="_blank" rel="noopener noreferrer"><BookOpen aria-hidden="true" />Projeto no GitHub</a>
        </div>
      </div>
    </footer>
    <div id="message" className={'notice' + (message ? ' visible' : '')} role="status" aria-live="polite">
      {message && <><CircleHelp aria-hidden="true" />{message}<Button aria-label="Dispensar aviso" onClick={() => setMessage('')}><X /></Button></>}
    </div>
    <Dialog.Root open={Boolean(modal)} onOpenChange={open => { if (!open) close(); }}>
      {modal && <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog-content" id={modal + '-dialog'}
          onOpenAutoFocus={event => {
            if (modal === 'manual') {
              event.preventDefault();
              const field = document.getElementById('manual-copy-text');
              field?.focus(); field?.select();
            }
          }}
          onCloseAutoFocus={event => {
            event.preventDefault();
            const target = previousFocus.current;
            if (target && target !== document.body && target.isConnected && !target.disabled && target.getClientRects().length) target.focus();
            else editor.current?.focus({ preventScroll: true });
          }}>
          <Dialog.Close asChild><Button className="dialog-x" aria-label="Fechar"><X /></Button></Dialog.Close>
          <Dialog.Title>{dialogContent[modal][0]}</Dialog.Title>
          <Dialog.Description>{dialogContent[modal][1]}</Dialog.Description>
          {modal === 'agent' && <>
            <p><a href="./llms.txt">Ler instruções para a IA (llms.txt)</a></p>
            {MCP_URL && <details><summary>Configuração para quem usa MCP</summary><AgentEndpoint /></details>}
            <a className="primary" href={repo + '#para-agentes'} target="_blank" rel="noopener noreferrer">Ver guia no GitHub<ArrowUpRight /></a>
          </>}
          {modal === 'privacy' && <>
            <p>Fotos importadas e páginas ficam salvas nos dados deste site no navegador. Copiar um briefing leva o texto à sua área de transferência. Você escolhe quando colá-lo na sua IA.</p>
            <p>Quando seu agente usa o MCP remoto, o Supabase recebe o conteúdo daquela chamada, como o tema, os pontos do carrossel ou o rascunho. O conector local processa esses dados no seu computador.</p>
            <p>Quem recebe um link de revisão de texto pode ler o rascunho no trecho depois de #p=. Para publicar, leve o texto, o PNG ou o PDF para o LinkedIn.</p>
            <p>Começou no endereço antigo? Seu rascunho continua no <a href="https://walissonvinicius.github.io/pauta-mcp/" target="_blank" rel="noopener noreferrer">editor do GitHub Pages</a>. Abra lá e copie o texto para cá.</p>
          </>}
          {modal === 'manual' && <Textarea id="manual-copy-text" aria-label="Conteúdo para copiar" readOnly value={manual} />}
          {(modal === 'discard' || modal === 'import') && <div className="modal-actions">
            <Dialog.Close asChild><Button className="secondary">{modal === 'discard' ? 'Continuar editando' : 'Manter o meu'}</Button></Dialog.Close>
            {modal === 'discard' ? <Button className="primary" id="confirm-discard" onClick={() => {
              updateText(''); setReceived(false); close(); setMessage('Rascunho descartado.');
            }}>Descartar rascunho</Button> : <Button className="primary" id="confirm-import" onClick={() => {
              acceptDraft(pending); close();
            }}>Usar texto do link</Button>}
          </div>}
        </Dialog.Content>
      </Dialog.Portal>}
    </Dialog.Root>
  </>;
}
