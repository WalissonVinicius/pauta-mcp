import { lazy, Suspense, useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-toggle-group';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Bot, CirclePause, FileText, Images, Image as ImageIcon, Play } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '../../components/aceternity/bento-grid.tsx';
import { BlurFade } from '../../components/BlurFade.tsx';
import { MagicCard } from '../../components/MagicCard.tsx';
import { Terminal, TypingAnimation } from '../../components/Terminal.tsx';
import Stack from '../../components/Stack.jsx';
import GlareHover from '../../components/GlareHover.jsx';
import PaperSurface from '../../components/PaperSurface.jsx';
import { CopyButton } from '../../components/CopyButton.jsx';
import art from '../../assets/folhas-de-luz.webp';
import firstPage from '../../assets/studio-architecture-thumb.webp';
import secondPage from '../../assets/studio-print-thumb.webp';
import './trails.css';

const PromptBrowser = lazy(() => import('../prompts/PromptBrowser.jsx'));
const BackgroundBeams = lazy(() => import('../../components/aceternity/background-beams.tsx').then(module => ({ default: module.BackgroundBeams })));
const pages = [firstPage, secondPage].map(src => <img className="card-image" key={src} src={src} width="180" height="224" alt="" />);
const fullPrompt = [
  'Quero criar uma publicação para o LinkedIn em português do Brasil. Leia https://pauta.walisson.dev/llms.txt para usar o método e os modelos do Pauta.',
  'Se não conseguir abrir o endereço, comece perguntando sobre meus interesses e quem vai ler. Se eu estiver sem ideias, sugira três pautas com um gancho, um formato e uma pergunta de apuração. Para notícias, use fonte primária com link e data, ou peça um link.',
  'Depois que eu escolher, escreva no meu tom. Se for imagem, dê a direção de arte. Se for carrossel, entregue capa, páginas e fechamento. Use fatos confirmados e mostre o material para eu revisar.',
  'Entregue a versão final separada, pronta para copiar. Para imagem ou carrossel, entregue a legenda e a arte ou PDF se puder gerar o arquivo. Se não puder, dê as instruções da imagem ou o conteúdo página por página. Ao final, indique o que devo colar ou anexar em “Começar publicação” no LinkedIn. Eu mesmo vou publicar.',
].join('\n\n');

const formats = [
  { id: 'texto', title: 'Escrever um post', description: 'Escreva, veja a prévia e copie o texto.', icon: FileText },
  { id: 'imagem', title: 'Montar uma imagem', description: 'Use uma foto própria e baixe a arte.', icon: ImageIcon },
  { id: 'carrossel', title: 'Criar um carrossel', description: 'Organize as páginas e baixe o PDF.', icon: Images },
];

const previewTabs = [
  { id: 'ia', label: 'Prompt', icon: Bot },
  { id: 'texto', label: 'Texto', icon: FileText },
  { id: 'imagem', label: 'Imagem', icon: ImageIcon },
  { id: 'carrossel', label: 'Carrossel', icon: Images },
];

const previewDetails = {
  ia: 'Cole no chat da sua IA para receber ideias e preparar seu primeiro post.',
  texto: 'Escreva e revise a legenda antes de copiar.',
  imagem: 'Troque a foto, escreva na arte e baixe em PNG.',
  carrossel: 'Edite as páginas e baixe um PDF para publicar.',
};

export default function Trails({ chooseFormat, copy, paused, toggleMotion }) {
  const reduced = useReducedMotion();
  const animated = !reduced && !paused;
  const [mode, setMode] = useState(() => new URLSearchParams(location.search).get('prompts') === '1' ? 'ia' : 'site');
  const [preview, setPreview] = useState('imagem');
  useEffect(() => {
    if (new URLSearchParams(location.search).get('prompts') === '1') {
      document.getElementById('trilhas')?.focus();
    }
  }, []);
  function select(next) {
    setMode(next);
    const url = new URL(location.href);
    if (next === 'ia') url.searchParams.set('prompts','1'); else url.searchParams.delete('prompts');
    history.replaceState(history.state, '', url);
  }

  function follow(event, next) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(next);
    const url = new URL(location.href);
    url.hash = 'trilhas';
    history.replaceState(history.state, '', url);
    requestAnimationFrame(() => document.getElementById('trilhas')?.focus());
  }

  const demo = <div className="home-showcase">
    <Tabs.Root className="format-switch home-preview-tabs" type="single" value={preview} aria-label="Experimentar formatos"
      onValueChange={next => { if (next) setPreview(next); }}>
      {previewTabs.map(({ id, label, icon: Icon }) => <Tabs.Item key={id} value={id} aria-controls="home-preview">
        <Icon aria-hidden="true" />{label}
      </Tabs.Item>)}
    </Tabs.Root>
    <div id="home-preview" className={'home-preview-stage ' + preview}>
      {preview === 'imagem' && <GlareHover className="home-photo-glare" width="100%" height="100%" borderRadius="0"
        borderColor="transparent" glareColor="#e1f2ff" glareOpacity={animated ? .28 : 0}>
        <img src={art} width="1000" height="750" alt="Lâminas de acrílico azul e verde refletidas no vidro" fetchPriority="high" />
        <strong className="home-preview-art-title">Luz e vidro</strong>
      </GlareHover>}
      {preview === 'carrossel' && <figure className="home-preview-pages">
        <div className="home-stack" aria-hidden="true"><Stack cards={pages} disableDrag reducedMotion={!animated} /></div>
        <figcaption><strong>Três olhares sobre a forma</strong><small>Exemplo de carrossel</small></figcaption>
      </figure>}
      {preview === 'texto' && <article className="home-preview-draft">
        <h2>O que aprendi ao começar</h2>
        <p>Por uma semana, anotei as perguntas que apareceram mais de uma vez no trabalho. Uma delas virou o guia que eu queria ter lido no meu primeiro dia.</p>
        <p>Que pergunta você ouve toda semana?</p>
      </article>}
      {preview === 'ia' && <blockquote className="home-preview-draft">
        <strong>Quero escrever meu primeiro post.</strong>
        <p>Me pergunte sobre meu trabalho e quem vai ler. Depois, sugira três ideias com um gancho e o melhor formato para cada uma.</p>
      </blockquote>}
    </div>
    <div className="home-preview-actions">
      <p>{previewDetails[preview]}</p>
      {preview === 'ia' ? <CopyButton className="primary" label="Copiar roteiro"
        onCopy={() => copy(fullPrompt, 'Prompt copiado. Cole na conversa com a sua IA.')} /> :
        <a className="secondary" href={'?formato=' + preview} onClick={event => chooseFormat(event, preview)}>
          Abrir editor<ArrowRight aria-hidden="true" />
        </a>}
    </div>
  </div>;

  return <>
    <section className="home-opening" aria-labelledby="studio-title">
      <PaperSurface cover speed={animated ? .26 : 0} />
      {animated && <Suspense fallback={null}><div className="home-beams" aria-hidden="true"><BackgroundBeams /></div></Suspense>}
      <div className="home-intro wrap">
        <div className="home-intro-copy">
          <h1 id="studio-title">Seu próximo post começa aqui.</h1>
          <p>Encontre ideias para o LinkedIn. Use os roteiros com sua IA ou prepare o texto, a imagem ou o carrossel no Pauta.</p>
          <div className="home-choices">
            <a className="primary" href="?prompts=1#trilhas" onClick={event => follow(event, 'ia')}><Bot aria-hidden="true" />Usar na minha IA</a>
            <a className="secondary" href="#trilhas" onClick={event => follow(event, 'site')}>Criar no site<ArrowRight aria-hidden="true" /></a>
          </div>
        </div>
        <BlurFade duration={animated ? .44 : 0} offset={animated ? 13 : 0} blur={animated ? '4px' : '0px'}>
          <MagicCard className="home-showcase-magic" gradientFrom="#b9f36e" gradientTo="#78baff"
            gradientOpacity={animated ? .3 : 0} gradientColor="rgba(223,243,255,.12)">{demo}</MagicCard>
        </BlurFade>
      </div>
    </section>
    <section id="trilhas" className="home-work wrap" data-moving={animated} tabIndex={-1} aria-labelledby="trails-title">
      <div className="home-work-heading">
        <h2 id="trails-title">Escolha como começar</h2>
        {!reduced && <button type="button" className="quiet" onClick={toggleMotion}>
          {paused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}{paused ? 'Ativar animações' : 'Pausar animações'}
        </button>}
      </div>
      <Tabs.Root className="format-switch home-tabs" type="single" value={mode} aria-label="Como você quer criar?"
        onValueChange={next => { if (next) select(next); }}>
        <Tabs.Item value="site">Criar no site</Tabs.Item>
        <Tabs.Item value="ia">Prompts para minha IA</Tabs.Item>
      </Tabs.Root>
      {mode === 'site' ? <BentoGrid className="home-formats">
        {formats.map(({id,title,description,icon: Icon}) => <BentoGridItem key={id} className={'home-format '+id}
          header={<div className="home-sample" aria-hidden="true">
            {id === 'imagem' && <GlareHover className="home-photo-glare" width="100%" height="100%" borderRadius="0"
              borderColor="transparent" glareColor="#e1f2ff" glareOpacity={.32}><img src={art} width="1000" height="750" alt="" /></GlareHover>}
            {id === 'carrossel' && <div className="home-stack"><Stack cards={pages} disableDrag reducedMotion={!animated}
              autoplay={animated} autoplayDelay={3400} /></div>}
            {id === 'texto' && <Terminal className="home-terminal" sequence={false}>
              {animated ? <TypingAnimation duration={50}>O que aprendi ao começar</TypingAnimation> : <span>O que aprendi ao começar</span>}
            </Terminal>}
          </div>}
          title={<a href={'?formato='+id} data-format={id} onClick={event => chooseFormat(event, id)}>
            <Icon aria-hidden="true" />{title}<ArrowRight aria-hidden="true" /></a>} description={description} />)}
      </BentoGrid> : <div className="home-prompt-panel prompts-dialog home-embedded">
        <div className="home-prompt-intro">
          <div><h3>Prepare o post na sua IA</h3><p>Copie o passo a passo para o seu chat ou escolha um modelo abaixo.</p></div>
          <CopyButton id="copy-agent-prompt" className="primary" label="Copiar prompt"
            onCopy={() => copy(fullPrompt, 'Prompt copiado. Cole na conversa com a sua IA.')} />
        </div>
        <Suspense fallback={<p role="status">Abrindo os modelos…</p>}>
          <PromptBrowser format="texto" onCopy={prompt => copy(prompt, 'Pedido copiado. Cole na conversa com a sua IA.')} />
        </Suspense>
      </div>}
    </section>
    <section id="publicar" className="home-publish wrap" aria-labelledby="publish-title">
      <h2 id="publish-title">Publique no LinkedIn</h2>
      <p>Abra <strong>Começar publicação</strong> no LinkedIn. Cole o texto, anexe sua imagem ou use <strong>Documento</strong> para o PDF do carrossel. Confira a prévia antes de publicar.</p>
      <a className="primary" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">Abrir LinkedIn</a>
    </section>
  </>;
}
