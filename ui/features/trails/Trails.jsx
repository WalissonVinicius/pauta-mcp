import { useReducedMotion } from 'motion/react';
import { ArrowRight, GalleryHorizontalEnd, Image as ImageIcon, Lightbulb, Pause, Play, Type } from 'lucide-react';
import { BentoGrid, BentoGridItem } from '../../components/aceternity/bento-grid.tsx';
import Stack from '../../components/Stack.jsx';
import SpotlightCard from '../../components/SpotlightCard.jsx';
import { ShineBorder } from '../../components/ShineBorder.tsx';
import PaperSurface from '../../components/PaperSurface.jsx';
import BlurText from '../../components/BlurText.jsx';
import { GridPattern } from '../../components/GridPattern.jsx';
import { AnimatedGridPattern } from '../../components/AnimatedGridPattern.tsx';
import { Terminal, TypingAnimation } from '../../components/Terminal.tsx';
import GlareHover from '../../components/GlareHover.jsx';
import { CopyButton } from '../../components/CopyButton.jsx';
import EmptyPostSkeleton from '../../components/skullet/EmptyPostSkeleton.jsx';
import Tooltip from '../../components/Tooltip.jsx';
import notebook from '../../../web/assets/pauta-book.svg';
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
  return <>
    <section className="trails-opening" data-moving={animated} aria-labelledby="studio-title">
      <PaperSurface cover speed={animated ? .5 : 0} />
      <div className="trails-intro wrap">
        <div>
          <h1 id="studio-title">Crie seu próximo<br /><em>{paused ? 'post no LinkedIn.' : <BlurText text="post no LinkedIn." />}</em></h1>
        </div>
        <SpotlightCard className="trails-handoff" spotlightColor="rgba(255,159,111,.22)">
          <ShineBorder className="trails-shine" aria-hidden="true" duration={3.5} shineColor={['#fd8a4a', '#fff4cf']} />
          <img src={notebook} alt="" width="58" height="58" />
          <div>
            <h2>Tudo na sua IA</h2>
            <p>Um prompt para ir da ideia à revisão.</p>
            <div className="trails-handoff-actions">
              <CopyButton id="copy-agent-prompt" className="primary" label="Copiar prompt"
                onCopy={() => copy(fullPrompt, 'Prompt copiado. Cole na conversa com a sua IA.')} />
              <Tooltip label="Leia as instruções que o prompt indica à IA"><a href="./llms.txt">llms.txt</a></Tooltip>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
    <section id="trilhas" className="trails-library wrap" data-moving={animated} tabIndex={-1} aria-labelledby="trails-title">
      <header className="trails-library-heading">
        <h2 id="trails-title">Trilhas de publicação</h2>
        {!reduced && <button type="button" className="quiet" onClick={toggleMotion}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}{paused ? 'Ativar animações' : 'Pausar animações'}
        </button>}
      </header>
      <BentoGrid className="trails-grid">
        <BentoGridItem className="trail trail-ideas" header={<div className="trail-media" aria-hidden="true">
          {animated ? <AnimatedGridPattern width={19} height={19} numSquares={11} maxOpacity={.72} duration={1.75}
            className="trails-grid-pattern trails-animated-grid" /> : <GridPattern width={19} height={19} className="trails-grid-pattern" />}
          <Lightbulb />
        </div>} title={<a href="?prompts=1"><Lightbulb aria-hidden="true" />Ideias<ArrowRight aria-hidden="true" /></a>}
          description="Destrave o primeiro post." />
        <BentoGridItem className="trail trail-image" header={<div className="trail-media">
          <GlareHover width="100%" height="100%" borderRadius="0" borderColor="transparent" background="#8a3a1c"
            glareColor="#ffd4ad" glareOpacity={.5} transitionDuration={580} playOnce className="trail-photo">
            <img src={camera} width="1080" height="1350" alt="" />
          </GlareHover>
        </div>} title={<a href="?formato=imagem" data-format="imagem" onClick={event => chooseFormat(event, 'imagem')}>
          <ImageIcon aria-hidden="true" />Imagem<ArrowRight aria-hidden="true" /></a>} description="Edite e baixe sua arte." />
        <BentoGridItem className="trail trail-carousel" header={<div className="trail-media" aria-hidden="true">
          <div className="trails-stack"><Stack cards={cards} disableDrag reducedMotion={!animated}
            autoplay={animated} autoplayDelay={2800} pauseOnHover /></div>
        </div>} title={<a href="?formato=carrossel" data-format="carrossel" onClick={event => chooseFormat(event, 'carrossel')}>
          <GalleryHorizontalEnd aria-hidden="true" />Carrossel<ArrowRight aria-hidden="true" /></a>} description="Monte e ordene as páginas." />
        <BentoGridItem className="trail trail-text" header={<div className="trail-media" aria-hidden="true">
          <Terminal className="trail-type" sequence={false}>
            {animated ? <TypingAnimation duration={45}>Ideia que virou post</TypingAnimation> : <span>Ideia que virou post</span>}
            <EmptyPostSkeleton />
          </Terminal>
        </div>} title={<a href="?formato=texto" data-format="texto" onClick={event => chooseFormat(event, 'texto')}>
          <Type aria-hidden="true" />Texto<ArrowRight aria-hidden="true" /></a>} description="Escreva e veja a prévia." />
      </BentoGrid>
    </section>
  </>;
}
