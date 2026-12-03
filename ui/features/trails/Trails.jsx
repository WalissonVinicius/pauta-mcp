import { lazy, Suspense, useEffect, useState } from 'react';
import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, CirclePause, FileText, Images, Image as ImageIcon, Play } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '../../components/aceternity/bento-grid.tsx';
import { BlurFade } from '../../components/BlurFade.tsx';
import { MagicCard } from '../../components/MagicCard.tsx';
import Stack from '../../components/Stack.jsx';
import GlareHover from '../../components/GlareHover.jsx';
import PaperSurface from '../../components/PaperSurface.jsx';
import { CopyButton } from '../../components/CopyButton.jsx';
import camera from '../../assets/studio-cover.webp';
import architecture from '../../assets/studio-architecture-thumb.webp';
import print from '../../assets/studio-print-thumb.webp';
import './trails.css';

const PromptBrowser = lazy(() => import('../prompts/PromptBrowser.jsx'));
const BackgroundBeams = lazy(() => import('../../components/aceternity/background-beams.tsx')
  .then(module => ({ default: module.BackgroundBeams })));

const fullPrompt = [
  'Quero criar uma publicação para o LinkedIn em português do Brasil. Leia https://pauta.walisson.dev/llms.txt para usar o método e os modelos do Pauta.',
  'Se não conseguir abrir o endereço, comece perguntando sobre meus interesses e quem vai ler. Se eu estiver sem ideias, sugira três pautas com um gancho, um formato e uma pergunta de apuração. Para notícias, use fonte primária com link e data, ou peça um link.',
  'Depois que eu escolher, escreva no meu tom. Se for imagem, dê a direção de arte. Se for carrossel, entregue capa, páginas e fechamento. Use fatos confirmados e mostre o material para eu revisar.',
  'Entregue a versão final separada, pronta para copiar. Para imagem ou carrossel, entregue a legenda e a arte ou PDF se puder gerar o arquivo. Se não puder, dê as instruções da imagem ou o conteúdo página por página. Ao final, indique o que devo colar ou anexar em “Começar publicação” no LinkedIn. Eu mesmo vou publicar.',
].join('\n\n');

const formats = [
  { id: 'texto', label: 'Texto', title: 'Escrever um post', detail: 'Revise a legenda com uma prévia de leitura.', icon: FileText },
  { id: 'imagem', label: 'Imagem', title: 'Montar uma imagem', detail: 'Traga sua foto ou escolha uma da galeria. Baixe em PNG.', icon: ImageIcon },
  { id: 'carrossel', label: 'Carrossel', title: 'Criar um carrossel', detail: 'Organize as páginas e exporte um PDF.', icon: Images },
];
const previewTabs = [{ id: 'ia', label: 'Prompt', icon: Bot }, ...formats];
const pages = [print, architecture].map(src => <img key={src} src={src} width="180" height="224" alt="" />);

function focusTrail() {
  const trail = document.getElementById('trilhas');
  trail?.focus({ preventScroll: true });
  trail?.scrollIntoView({ block: 'start' });
}

function GalleryPreview({ preview, animated }) {
  if (preview === 'imagem') {
    return <GlareHover className="gallery-photo" width="100%" height="100%" borderRadius="0"
      borderColor="transparent" glareColor="#fff4dd" glareOpacity={animated ? .2 : 0}>
      <img src={camera} width="600" height="750" alt="Câmera analógica sobre papel laranja" fetchPriority="high" />
      <span>O que aprendi<br /> ao começar</span>
    </GlareHover>;
  }
  if (preview === 'carrossel') {
    return <figure className="gallery-carousel">
      <div aria-hidden="true" className="gallery-stack"><Stack cards={pages} disableDrag reducedMotion={!animated} /></div>
      <figcaption><strong>Três olhares sobre a forma</strong><p>Capa, desenvolvimento e fechamento no mesmo PDF.</p></figcaption>
    </figure>;
  }
  if (preview === 'texto') {
    return <article className="gallery-sheet">
      <h2>O que aprendi ao começar</h2>
      <p>Por uma semana, anotei as perguntas que apareciam mais de uma vez no trabalho. Uma delas virou o guia que eu queria ter lido no meu primeiro dia.</p>
      <p>Que pergunta você ouve toda semana?</p>
    </article>;
  }
  return <blockquote className="gallery-sheet">
    <strong>Quero escrever meu primeiro post.</strong>
    <p>Me pergunte sobre meu trabalho e quem vai ler. Sugira três ideias com um começo e um formato para cada uma.</p>
  </blockquote>;
}

export default function Trails({ chooseFormat, copy, paused, toggleMotion }) {
  const reduced = useReducedMotion();
  const animated = !reduced && !paused;
  const [mode, setMode] = useState(() => new URLSearchParams(location.search).get('prompts') === '1' ? 'ia' : 'site');
  const [preview, setPreview] = useState('imagem');

  useEffect(() => {
    function syncTrail() {
      const prompts = new URLSearchParams(location.search).get('prompts') === '1';
      setMode(prompts ? 'ia' : 'site');
      if (prompts) focusTrail();
    }
    syncTrail();
    window.addEventListener('popstate', syncTrail);
    return () => window.removeEventListener('popstate', syncTrail);
  }, []);

  function select(next, jump = false) {
    setMode(next);
    const url = new URL(location.href);
    if (next === 'ia') url.searchParams.set('prompts', '1'); else url.searchParams.delete('prompts');
    if (jump) url.hash = 'trilhas';
    history.replaceState(history.state, '', url);
    if (jump) requestAnimationFrame(focusTrail);
  }

  function follow(event, next) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(next, true);
  }

  function copyPrompt() {
    return copy(fullPrompt, 'Prompt copiado. Cole na conversa com a sua IA.');
  }

  const current = previewTabs.find(tab => tab.id === preview);

  return <>
    <section className="launch" aria-labelledby="studio-title">
      <div className="launch-field">
        <PaperSurface cover warm speed={animated ? .22 : 0} />
        {animated && <Suspense fallback={null}><div className="home-beams" aria-hidden="true"><BackgroundBeams /></div></Suspense>}
      </div>
      <div className="launch-inner wrap">
        <div className="launch-copy">
          <h1 id="studio-title">Do zero ao primeiro<br className="wide-break" /> post no LinkedIn.</h1>
          <p>Encontre um assunto, teste um formato e prepare o que vai publicar.</p>
          <div className="launch-actions">
            <a className="primary" href="?prompts=1#trilhas" onClick={event => follow(event, 'ia')}>
              Usar na minha IA<ArrowRight aria-hidden="true" />
            </a>
            <a className="secondary" href="#trilhas" onClick={event => follow(event, 'site')}>
              Criar no site<ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
        <BlurFade className="launch-demo" initial={animated ? undefined : false} duration={animated ? .5 : 0} offset={9} blur="4px">
          <MagicCard className="home-showcase" gradientFrom="#ff936d" gradientTo="#4a3531" gradientColor="#ff9772" gradientOpacity={animated ? .14 : 0}>
            <div className="gallery">
              <div className="gallery-bar">
                <h2>Experimente no Pauta</h2>
                {!reduced && <button type="button" className="quiet motion-control" onClick={toggleMotion}>
                  {paused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
                  <span>{paused ? 'Ativar animações' : 'Pausar animações'}</span>
                </button>}
              </div>
              <div className="gallery-body">
                <ToggleGroup.Root type="single" className="format-switch gallery-tabs" value={preview} aria-label="Experimentar formatos"
                  onValueChange={next => { if (next) setPreview(next); }}>
                  {previewTabs.map(({ id, label, icon: Icon }) => <ToggleGroup.Item key={id} value={id} aria-controls="home-preview">
                    <Icon aria-hidden="true" />{label}
                  </ToggleGroup.Item>)}
                </ToggleGroup.Root>
                <div id="home-preview" className="gallery-preview" data-preview={preview}>
                  <GalleryPreview preview={preview} animated={animated} />
                </div>
                <div className="gallery-next">
                  <h3>{preview === 'ia' ? 'Use a IA que você já conhece' : current.title}</h3>
                  <p>{preview === 'ia' ? 'Copie o roteiro e cole no seu chat.' : current.detail}</p>
                  {preview === 'ia' ? <CopyButton className="primary" label="Copiar roteiro" onCopy={copyPrompt} /> :
                    <a className="secondary" href={'?formato=' + preview} onClick={event => chooseFormat(event, preview)}>
                      Abrir editor<ArrowRight aria-hidden="true" />
                    </a>}
                </div>
              </div>
            </div>
          </MagicCard>
        </BlurFade>
      </div>
    </section>

    <section id="trilhas" className="trail-section" tabIndex={-1} aria-labelledby="trails-title">
      <div className="wrap trail-inner">
        <header className="trail-header">
          <h2 id="trails-title">Escolha como começar</h2>
          <ToggleGroup.Root className="format-switch trail-tabs" type="single" value={mode} aria-label="Como você quer criar?"
            onValueChange={next => { if (next) select(next); }}>
            <ToggleGroup.Item value="site">Criar no site</ToggleGroup.Item>
            <ToggleGroup.Item value="ia">Prompts para minha IA</ToggleGroup.Item>
          </ToggleGroup.Root>
        </header>
        {mode === 'site' ? <BentoGrid className="trail-formats">
          {formats.map(({ id, title, detail, icon: Icon }) => <BentoGridItem key={id} className={'trail-card ' + id}
            header={id === 'imagem' ? <img className="trail-card-image" src={camera} alt="" loading="lazy" /> :
              id === 'carrossel' ? <div className="trail-card-pages" aria-hidden="true"><Stack cards={pages} disableDrag reducedMotion={!animated} /></div> : null}
            title={<a href={'?formato=' + id} data-format={id} onClick={event => chooseFormat(event, id)}>
              <Icon aria-hidden="true" />{title}<ArrowRight aria-hidden="true" />
            </a>} description={detail} />)}
        </BentoGrid> : <div className="home-prompt-panel">
          <aside className="trail-prompt-copy">
            <Bot aria-hidden="true" />
            <h3>Leve o Pauta para seu chat</h3>
            <p>Use o roteiro completo ou copie um dos modelos para começar.</p>
            <CopyButton id="copy-agent-prompt" className="primary" label="Copiar prompt" onCopy={copyPrompt} />
            <a href="./llms.txt" target="_blank" rel="noopener noreferrer">Ler guia para a IA<ArrowUpRight aria-hidden="true" /></a>
          </aside>
          <div className="prompts-dialog trail-prompt-library">
            <Suspense fallback={<p role="status">Abrindo os modelos…</p>}>
              <PromptBrowser format="texto" onCopy={prompt => copy(prompt, 'Pedido copiado. Cole na conversa com a sua IA.')} />
            </Suspense>
          </div>
        </div>}
      </div>
    </section>

    <section id="publicar" className="publish-section" aria-labelledby="publish-title">
      <div className="wrap publish-inner">
        <div>
          <h2 id="publish-title">Publique no LinkedIn</h2>
          <p>Você decide quando publicar pela sua conta.</p>
          <a className="primary" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
            Abrir LinkedIn<ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <ol className="publish-steps">
          <li><strong>Abra uma publicação</strong><span>No LinkedIn, selecione <b>Começar publicação</b>.</span></li>
          <li><strong>Adicione seu conteúdo</strong><span>Cole o texto, anexe a imagem ou use <b>Documento</b> para o PDF do carrossel.</span></li>
          <li><strong>Revise e publique</strong><span>Confira a prévia antes de clicar em <b>Publicar</b>.</span></li>
        </ol>
      </div>
    </section>
  </>;
}
