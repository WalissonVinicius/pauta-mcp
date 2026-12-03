import { useReducedMotion } from 'motion/react';
import { ArrowRight, GalleryHorizontalEnd, Image as ImageIcon, Pause, Play, Type } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '../../components/aceternity/bento-grid.tsx';
import Stack from '../../components/Stack.jsx';
import { MagicCard } from '../../components/MagicCard.tsx';
import { BlurFade } from '../../components/BlurFade.tsx';
import PaperSurface from '../../components/PaperSurface.jsx';
import { GridPattern } from '../../components/GridPattern.jsx';
import { AnimatedGridPattern } from '../../components/AnimatedGridPattern.tsx';
import { Terminal, TypingAnimation } from '../../components/Terminal.tsx';
import GlareHover from '../../components/GlareHover.jsx';
import { CopyButton } from '../../components/CopyButton.jsx';
import EmptyPostSkeleton from '../../components/skullet/EmptyPostSkeleton.jsx';
import { PromptLibrary } from '../prompts/PromptLibrary.jsx';
import demo from '../../assets/studio-post-example.webp';
import camera from '../../assets/studio-cover.webp';
import architecture from '../../assets/studio-architecture-thumb.webp';
import print from '../../assets/studio-print-thumb.webp';
import cover from '../../assets/studio-cover-thumb.webp';
import './trails.css';

const cards = [architecture, cover, print].map(src => <img className="card-image" key={src} src={src} alt="" width="180" height="224" />);
const guide = 'https://pauta.walisson.dev/llms.txt';
const fullPrompt = [
  'Quero criar uma publicação para o LinkedIn com a sua ajuda, em português do Brasil.',
  `Leia o guia do Pauta em ${guide} e use as instruções e os exemplos que ele indica. Se não conseguir abrir o endereço, siga o roteiro abaixo.`,
  'Primeiro, pergunte o que me interessa e quem vai ler. Se eu estiver sem ideias, proponha três opções com um gancho, um formato e um ponto para apurar. Se eu quiser notícias, peça ou consulte a fonte primária, inclua link e data e confirme a informação.',
  'Espere eu escolher. Depois, escreva o post no meu tom, proponha a direção de arte se eu quiser imagem ou divida a ideia em capa, páginas e fechamento se eu escolher carrossel. Use os fatos que eu confirmar e mostre o resultado para eu revisar.',
].join('\n\n');

export default function Trails({ chooseFormat, copy, paused, toggleMotion }) {
  const reduced = useReducedMotion();
  const animated = !reduced && !paused;
  const preview = <img className="trails-example" src={demo} width="672" height="840"
    alt="Exemplo de post criado no Pauta com uma câmera sobre fundo laranja e o título O tempo da imagem" fetchPriority="high" />;
  return <>
    <section className="trails-opening" data-moving={animated} aria-labelledby="studio-title">
      <PaperSurface cover speed={animated ? .5 : 0} />
      <div className="trails-intro wrap">
        <div className="trails-copy">
          <h1 id="studio-title">Crie um post<br />para o LinkedIn</h1>
          <p>Encontre o que escrever e transforme a ideia em texto, imagem ou carrossel.</p>
          <div className="trails-handoff-actions">
            <PromptLibrary format="texto" copy={copy} label="Encontrar uma ideia" className="primary" />
            <CopyButton id="copy-agent-prompt" className="secondary" label="Copiar prompt"
              onCopy={() => copy(fullPrompt, 'Prompt copiado. Cole na conversa com a sua IA.')} />
          </div>
          <p className="trails-ai-hint">O prompt leva o passo a passo para a IA que você já usa.</p>
        </div>
        <figure className="trails-demo">
          {animated ? <AnimatedGridPattern width={29} height={29} numSquares={12} maxOpacity={.5} duration={2.1}
            className="trails-grid-pattern trails-animated-grid" /> : <GridPattern width={29} height={29} className="trails-grid-pattern" />}
          {animated ? <BlurFade className="trails-demo-stage" duration={.45} offset={12} blur="8px">
            <MagicCard className="trails-demo-frame" gradientFrom="#ffbb8e" gradientTo="#9a4d30"
              gradientColor="rgba(241,231,219,.12)" gradientOpacity={.5}>{preview}</MagicCard>
          </BlurFade> : <div className="trails-demo-stage"><div className="trails-demo-frame">{preview}</div></div>}
        </figure>
      </div>
    </section>
    <section id="trilhas" className="trails-library wrap" data-moving={animated} tabIndex={-1} aria-labelledby="trails-title">
      <header className="trails-library-heading">
        <h2 id="trails-title">O que você quer criar?</h2>
        {!reduced && <button type="button" className="quiet" onClick={toggleMotion}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}{paused ? 'Ativar animações' : 'Pausar animações'}
        </button>}
      </header>
      <BentoGrid className="trails-grid">
        <BentoGridItem className="trail trail-text" header={<div className="trail-media" aria-hidden="true">
          <Terminal className="trail-type" sequence={false}>
            {animated ? <TypingAnimation duration={45}>O que eu aprendi</TypingAnimation> : <span>O que eu aprendi</span>}
            <EmptyPostSkeleton />
          </Terminal>
        </div>} title={<a href="?formato=texto" data-format="texto" onClick={event => chooseFormat(event, 'texto')}>
          <Type aria-hidden="true" />Escrever um post<ArrowRight aria-hidden="true" /></a>} description="Escreva, revise e copie para o LinkedIn." />
        <BentoGridItem className="trail trail-image" header={<div className="trail-media">
          <GlareHover width="100%" height="100%" borderRadius="0" borderColor="transparent" background="#8a3a1c"
            glareColor="#ffd4ad" glareOpacity={.5} transitionDuration={580} playOnce className="trail-photo">
            <img src={camera} width="1080" height="1350" alt="" />
          </GlareHover>
        </div>} title={<a href="?formato=imagem" data-format="imagem" onClick={event => chooseFormat(event, 'imagem')}>
          <ImageIcon aria-hidden="true" />Montar uma imagem<ArrowRight aria-hidden="true" /></a>} description="Use sua foto ou escolha uma de exemplo." />
        <BentoGridItem className="trail trail-carousel" header={<div className="trail-media" aria-hidden="true">
          <div className="trails-stack"><Stack cards={cards} disableDrag reducedMotion={!animated}
            autoplay={animated} autoplayDelay={2800} pauseOnHover /></div>
        </div>} title={<a href="?formato=carrossel" data-format="carrossel" onClick={event => chooseFormat(event, 'carrossel')}>
          <GalleryHorizontalEnd aria-hidden="true" />Criar um carrossel<ArrowRight aria-hidden="true" /></a>} description="Junte várias páginas em um PDF." />
      </BentoGrid>
    </section>
  </>;
}
