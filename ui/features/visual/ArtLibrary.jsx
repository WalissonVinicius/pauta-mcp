import { lazy, Suspense, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Shapes, X } from 'lucide-react';
import { ReferencePicker } from '../../components/ReferencePicker.jsx';
import camera from '../../assets/studio-cover.webp';
import architecture from '../../assets/studio-architecture.webp';
import print from '../../assets/studio-print.webp';
import cameraThumb from '../../assets/studio-cover-thumb.webp';
import architectureThumb from '../../assets/studio-architecture-thumb.webp';
import printThumb from '../../assets/studio-print-thumb.webp';
import light from '../../assets/folhas-de-luz.webp';
import lightThumb from '../../assets/folhas-de-luz-thumb.webp';
import './art-library.css';

const TextureMaker = lazy(() => import('./TextureMaker.jsx'));

export const artLibrary = [
  { id: 'camera', label: 'Câmera', src: camera, thumb: cameraThumb, alt: 'Câmera analógica de metal e couro sobre papel laranja, sob luz lateral.' },
  { id: 'arquitetura', label: 'Arquitetura', src: architecture, thumb: architectureThumb, alt: 'Paredes de concreto azul com uma janela redonda e sombra diagonal.' },
  { id: 'impressao', label: 'Serigrafia', src: print, thumb: printThumb, alt: 'Mão puxando um rodo de madeira com tinta amarela sobre uma tela verde.' },
  { id: 'luz', label: 'Luz e vidro', src: light, thumb: lightThumb, alt: 'Lâminas de acrílico azul e verde refletidas sobre vidro escuro.' },
];
const options = artLibrary.map(({ id, label, thumb }) => ({ value: id, label, src: thumb }));

export function ArtLibrary({ value, onSelect, onGenerate }) {
  const [open, setOpen] = useState(false);
  return <fieldset className="art-library">
    <legend>Imagens do estúdio</legend>
    <ReferencePicker options={options} value={value} onChange={onSelect} />
    {onGenerate && <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="art-texture-trigger"><Shapes aria-hidden="true" />Criar fundo</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="texture-overlay" />
        <Dialog.Content className="texture-dialog">
          <header><Dialog.Title>Criar fundo</Dialog.Title><Dialog.Close aria-label="Fechar gerador de fundo"><X aria-hidden="true" /></Dialog.Close></header>
          <Dialog.Description>Escolha o desenho e as duas tintas para usar na sua arte.</Dialog.Description>
          <Suspense fallback={<p role="status">Abrindo as texturas…</p>}>
            <TextureMaker onApply={async values => { await onGenerate(values); setOpen(false); }} />
          </Suspense>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>}
  </fieldset>;
}
