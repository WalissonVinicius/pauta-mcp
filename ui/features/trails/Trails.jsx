import { lazy, Suspense, useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-toggle-group';
import { useReducedMotion } from 'motion/react';
import { ArrowRight, Bot, CirclePause, Code, FileText, Images, Image as ImageIcon, Play } from 'lucide-react';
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
].join('\n\n');

const formats = [
  { id: 'texto', title: 'Escrever um post', description: 'Escreva, veja a prévia e copie o texto.', icon: FileText },
  { id: 'imagem', title: 'Montar uma imagem', description: 'Use uma foto própria e baixe a arte.', icon: ImageIcon },
  { id: 'carrossel', title: 'Criar um carrossel', description: 'Organize as páginas e baixe o PDF.', icon: Images },
];

export default function Trails({ chooseFormat, copy, paused, toggleMotion }) {
  const reduced = useReducedMotion();
  const animated = !reduced && !paused;
  const [mode, setMode] = useState(() => new URLSearchParams(location.search).get('prompts') === '1' ? 'ia' : 'site');
  useEffect(() => {
    if (new URLSearchParams(location.search).get('prompts') === '1') {
      document.getElementById('trilhas')?.focus();
    }
  }, []);
  const post = <div className="home-showcase">
    <img src={art} width="1000" height="750" alt="Escultura de lâminas transparentes em azul e verde sobre vidro, um exemplo de arte para o post" fetchPriority="high" />
    <div className="home-showcase-caption"><ImageIcon aria-hidden="true" /><span><strong>Uma imagem para o seu post</strong><small>Edite, baixe e leve para o LinkedIn</small></span></div>
  </div>;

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

  return <>
    <section className="home-opening" aria-labelledby="studio-title">
      <PaperSurface cover speed={animated ? .26 : 0} />
      {animated && <Suspense fallback={null}><div className="home-beams" aria-hidden="true"><BackgroundBeams /></div></Suspense>}
      <div className="home-intro wrap">
        <h1 id="studio-title">Do primeiro rascunho<br /> ao post no LinkedIn</h1>
        <p>Use os prompts na IA que você já conhece ou crie texto, imagem e carrossel aqui.</p>
        <div className="home-choices">
          <a className="primary" href="?prompts=1#trilhas" onClick={event => follow(event, 'ia')}><Bot aria-hidden="true" />Usar na minha IA</a>
          <a className="secondary" href="#trilhas" onClick={event => follow(event, 'site')}>Criar no site<ArrowRight aria-hidden="true" /></a>
        </div>
        {animated ? <BlurFade duration={.44} offset={13} blur="4px">
          <MagicCard className="home-showcase-magic" gradientFrom="#b9f36e" gradientTo="#78baff"
            gradientOpacity={.3} gradientColor="rgba(223,243,255,.12)">{post}</MagicCard>
        </BlurFade> : post}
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
          <div><h3>Quer que a IA te guie?</h3><p>Copie o passo a passo ou escolha um modelo abaixo.</p></div>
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
      <details className="home-api">
        <summary><Code aria-hidden="true" />Como conectar pela API do LinkedIn</summary>
        <ol>
          <li><a href="https://www.linkedin.com/developers/apps">Crie um app no LinkedIn Developers</a>, associe a Página solicitada e confira <strong>Share on LinkedIn</strong> em Produtos. Se o cadastro pedir a política do Pauta, use a <a href="./privacidade.html">página de privacidade</a>.</li>
          <li>Configure a URL de retorno. Peça que a pessoa autorize o aplicativo com a permissão <code>w_member_social</code>.</li>
          <li>Troque o código pelo token no servidor. Use o token para enviar o post que a pessoa revisou.</li>
        </ol>
        <a href="https://github.com/WalissonVinicius/pauta-mcp/blob/main/docs/linkedin.md">Ver guia técnico e exemplos no GitHub</a>
      </details>
    </section>
  </>;
}
