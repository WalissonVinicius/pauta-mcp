import { lazy, Suspense, useEffect, useState } from 'react';
import * as ToggleGroup from '@radix-ui/react-toggle-group';
import { useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Bot, CirclePause, FileText, Images, Image as ImageIcon, LockKeyhole, Play, Send } from 'lucide-react';
import { BlurFade } from '../../components/BlurFade.tsx';
import Stack from '../../components/Stack.jsx';
import GlareHover from '../../components/GlareHover.jsx';
import PaperSurface from '../../components/PaperSurface.jsx';
import { CopyButton } from '../../components/CopyButton.jsx';
import camera from '../../assets/studio-cover.webp';
import architecture from '../../assets/studio-architecture-thumb.webp';
import print from '../../assets/studio-print-thumb.webp';
import brand from '../../../web/assets/mark.svg';
import './hyze-components.css';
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
const steps = [
  { id: 'ideia', label: 'Ideia', note: 'Encontre um assunto' },
  { id: 'rascunho', label: 'Rascunho', note: 'Escolha um formato' },
  { id: 'publicar', label: 'Publicação', note: 'Leve ao LinkedIn' },
];
const exportGuide = [
  { label: 'Texto', detail: 'Copie e cole na publicação.', icon: FileText },
  { label: 'Imagem', detail: 'Anexe o PNG com a legenda.', icon: ImageIcon },
  { label: 'Carrossel', detail: 'Anexe o PDF como Documento.', icon: Images },
];
const questions = [
  ['Preciso conectar meu LinkedIn?', 'Abra o LinkedIn pela sua conta. O Pauta prepara o texto ou o arquivo, e você faz a publicação.'],
  ['Preciso de uma IA para usar o editor?', 'Você pode escrever, montar uma imagem ou exportar um carrossel direto no site. A IA ajuda quando você quer ideias ou uma revisão.'],
  ['Onde ficam meus rascunhos?', 'Os rascunhos, as fotos importadas e as páginas ficam neste navegador.'],
];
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
      <span>Meu primeiro<br /> portfólio</span>
    </GlareHover>;
  }
  if (preview === 'carrossel') {
    return <figure className="gallery-carousel">
      <div aria-hidden="true" className="gallery-stack"><Stack cards={pages} disableDrag reducedMotion={!animated} /></div>
      <figcaption><strong>Meu primeiro portfólio</strong><p>Como escolhi as fotos, o que aprendi montando a página e o que faria diferente.</p></figcaption>
    </figure>;
  }
  return <article className="gallery-sheet">
    <h3>Meu primeiro portfólio</h3>
    <p>Eu tinha dezenas de fotos guardadas. Escolhi cinco, montei uma página e pedi a dois colegas que me dissessem o que entenderam do meu trabalho.</p>
    <p>A melhor pergunta virou a primeira frase da página. O que você mostraria no seu primeiro portfólio?</p>
  </article>;
}

export default function Trails({ chooseFormat, copy, paused, toggleMotion }) {
  const reduced = useReducedMotion();
  const animated = !reduced && !paused;
  const [mode, setMode] = useState(() => new URLSearchParams(location.search).get('prompts') === '1' ? 'ia' : 'site');
  const [step, setStep] = useState('ideia');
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

  const current = formats.find(format => format.id === preview);

  return <>
    <section className="hero lc-hero pauta-hero" aria-labelledby="studio-title">
      <div className="hero__art" aria-hidden="true">
        <PaperSurface cover speed={animated ? .22 : 0} />
        {animated && <Suspense fallback={null}><div className="home-beams" aria-hidden="true"><BackgroundBeams /></div></Suspense>}
      </div>
      <div className="wrap hero__in">
        <h1 id="studio-title" className="h1">Crie para o LinkedIn.<br />{' '}<span className="shine">Do texto ao carrossel.</span></h1>
        <p className="sub">Use os prompts na sua IA ou prepare o post direto no Pauta. Publique pela sua conta quando estiver pronto.</p>
        <div className="ctas">
          <a className="btn btn--ink" href="?prompts=1#trilhas" onClick={event => follow(event, 'ia')}>
            Usar na minha IA<ArrowRight aria-hidden="true" />
          </a>
          <a className="btn btn--text" href="#trilhas" onClick={event => follow(event, 'site')}>
            Criar no site<ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <section id="demonstracao" className="wrap lc-sec lc-how demo-section" aria-labelledby="demo-title">
      <header className="lc-head demo-header">
        <div>
          <h2 id="demo-title" className="h2">Da ideia à publicação</h2>
          <p className="lc-how__sub">Veja como um primeiro portfólio vira um post.</p>
        </div>
        {!reduced && <button type="button" className="quiet motion-control" onClick={toggleMotion}>
          {paused ? <Play aria-hidden="true" /> : <CirclePause aria-hidden="true" />}
          <span>{paused ? 'Ativar animações' : 'Pausar animações'}</span>
        </button>}
      </header>
      <BlurFade initial={animated ? undefined : false} duration={animated ? .4 : 0} offset={8} blur="3px">
        <div className="tw">
          <div className="tw__card">
            <div className="tw__stage">
              <div className="tw__win home-showcase">
                <div className="tw__bar" aria-hidden="true">
                  <span className="tw__dots"><i /><i /><i /></span>
                  <span className="tw__url"><LockKeyhole />pauta.walisson.dev</span>
                  <span className="tw__sp" />
                </div>
                <div className="tw__top"><img src={brand} width="20" height="20" alt="" /><span className="tw__sl" aria-hidden="true">/</span><span className="tw__pg">Meu primeiro portfólio</span></div>
                <div className="tw__app">
                  <ToggleGroup.Root type="single" className="tw__side step-tabs" value={step} aria-label="Etapas de uma publicação"
                    onValueChange={next => { if (next) setStep(next); }}>
                    {steps.map(({ id, label, note }, index) => <ToggleGroup.Item key={id} value={id} className={'tw__nav' + (step === id ? ' is-on' : '')}
                      aria-label={label} aria-controls="demo-stage">
                      <span className="step-index" aria-hidden="true">0{index + 1}</span>
                      <span>{label}<small>{note}</small></span>
                    </ToggleGroup.Item>)}
                  </ToggleGroup.Root>
                  <div id="demo-stage" className="tw__main demo-stage">
                    {step === 'ideia' && <div className="demo-idea">
                      <div className="demo-chat">
                        <p>Acabei de montar meu primeiro portfólio. Sobre o que eu poderia postar?</p>
                        <article>
                          <Bot aria-hidden="true" />
                          <div>
                            <h3>Conte o que mudou no seu jeito de apresentar o trabalho.</h3>
                            <p>Mostre como você escolheu os projetos e o que aprendeu com a primeira pessoa que viu a página.</p>
                          </div>
                        </article>
                      </div>
                      <div className="gallery-next">
                        <h3>Peça ideias à sua IA</h3>
                        <p>Copie o roteiro para receber ideias sobre o seu trabalho.</p>
                        <CopyButton className="primary" label="Copiar roteiro" onCopy={copyPrompt} />
                      </div>
                    </div>}
                    {step === 'rascunho' && <div className="gallery-body">
                      <ToggleGroup.Root type="single" className="format-switch gallery-tabs" value={preview} aria-label="Formato de exemplo"
                        onValueChange={next => { if (next) setPreview(next); }}>
                        {formats.map(({ id, label, icon: Icon }) => <ToggleGroup.Item key={id} value={id} aria-controls="home-preview">
                          <Icon aria-hidden="true" />{label}
                        </ToggleGroup.Item>)}
                      </ToggleGroup.Root>
                      <div id="home-preview" className="gallery-preview" data-preview={preview}>
                        <GalleryPreview preview={preview} animated={animated} />
                      </div>
                      <div className="gallery-next">
                        <h3>{current.title}</h3>
                        <p>{current.detail}</p>
                        <a className="secondary" href={'?formato=' + preview} onClick={event => chooseFormat(event, preview)}>
                          Abrir editor<ArrowRight aria-hidden="true" />
                        </a>
                      </div>
                    </div>}
                    {step === 'publicar' && <div className="demo-publish">
                      <ul className="export-guide">
                        {exportGuide.map(({ label, detail, icon: Icon }) => <li key={label}>
                          <Icon aria-hidden="true" />
                          <div><strong>{label}</strong><p>{detail}</p></div>
                        </li>)}
                      </ul>
                      <div className="gallery-next">
                        <Send aria-hidden="true" />
                        <h3>Publique pela sua conta</h3>
                        <p>Confira a legenda e o arquivo antes de publicar.</p>
                        <a className="secondary" href="#publicar">Ver instruções<ArrowDown aria-hidden="true" /></a>
                      </div>
                    </div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BlurFade>
    </section>

    <section id="trilhas" className="wrap lc-sec trail-section" tabIndex={-1} aria-labelledby="trails-title">
        <header className="lc-head trail-header">
          <h2 id="trails-title" className="h2">Escolha como começar</h2>
          <ToggleGroup.Root className="format-switch trail-tabs" type="single" value={mode} aria-label="Como você quer criar?"
            onValueChange={next => { if (next) select(next); }}>
            <ToggleGroup.Item value="site">Criar no site</ToggleGroup.Item>
            <ToggleGroup.Item value="ia">Prompts para minha IA</ToggleGroup.Item>
          </ToggleGroup.Root>
        </header>
        {mode === 'site' ? <div className="kinds lc-kinds trail-formats">
          {formats.map(({ id, title, detail, icon: Icon }) => <article key={id} className={'kind kind--tall trail-card ' + id}>
            <div className="kind__art" aria-hidden="true">
              {id === 'imagem' && <img className="trail-card-image" src={camera} alt="" loading="lazy" />}
              {id === 'carrossel' && <div className="trail-card-pages"><Stack cards={pages} disableDrag reducedMotion={!animated} /></div>}
              {id === 'texto' && <div className="trail-text-sample"><strong>Meu primeiro portfólio</strong><span>Escolhi cinco fotos e mostrei a página a dois colegas.</span></div>}
            </div>
            <div className="kind__txt">
              <div className="kind__head"><h3><a className="kind__lk" href={'?formato=' + id} data-format={id} onClick={event => chooseFormat(event, id)}>
                <Icon aria-hidden="true" />{title}<ArrowRight aria-hidden="true" />
              </a></h3></div>
              <p>{detail}</p>
            </div>
          </article>)}
        </div> : <div className="home-prompt-panel">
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
    </section>

    <section id="publicar" className="wrap lc-sec publish-section" aria-labelledby="publish-title">
      <div className="ctx publish-inner">
        <div>
          <h2 id="publish-title" className="h2">Publique no LinkedIn</h2>
          <p>Você decide quando publicar pela sua conta.</p>
          <a className="btn btn--ink" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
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

    <section id="duvidas" className="wrap lc-sec faq-section" aria-labelledby="faq-title">
      <div className="lc-faq">
        <div className="lc-faq__side"><h2 id="faq-title" className="h2">Dúvidas antes<br />{' '}<span className="dim">de começar.</span></h2></div>
        <div className="qa fq">
          {questions.map(([question, answer]) => <details key={question}>
            <summary>{question}<i aria-hidden="true" /></summary>
            <div><p>{answer}</p></div>
          </details>)}
        </div>
      </div>
    </section>
    <section className="end end--cta" aria-labelledby="start-title">
      <div className="wrap end__cta">
        <div className="ctx ctx--solo">
          <div className="ctx__copy">
            <h2 id="start-title" className="h2">Qual vai ser<br />{' '}<span className="dim">seu primeiro post?</span></h2>
            <div className="end__acts">
              <a className="btn btn--ink btn--lg" href="?prompts=1#trilhas" onClick={event => follow(event, 'ia')}>
                Ver ideias de post<ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </>;
}
