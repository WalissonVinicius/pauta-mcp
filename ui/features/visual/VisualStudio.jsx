import { useCallback, useEffect, useRef, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Copy, Download, ImagePlus, Plus, Trash2 } from 'lucide-react';
import { buildImageBrief } from '../../../supabase/functions/pauta-api/visual.js';
import { artLibrary, ArtLibrary } from './ArtLibrary.jsx';
import { SiteExport } from './SiteExport.jsx';
import { carouselPdf, download, drawArtwork, png, preparePhoto, sizes } from './artwork.js';
import { blankPage, maxPages, useVisualDrafts } from './drafts.js';
import './visual.css';

const reference = page => artLibrary.find(art => art.id === page.art) || artLibrary[0];
const source = page => page.photo || reference(page).src;
const description = page => page.alt ?? (page.photo ? '' : reference(page).alt);

function Artwork({ page, placement, index, count }) {
  const canvas = useRef(null);
  const [failed, setFailed] = useState(false);
  const [width, height] = sizes[placement];
  const image = source(page);
  const { title, body } = page;
  useEffect(() => {
    let cancelled = false;
    drawArtwork({ title, body }, image, placement, index + 1, count).then(frame => {
      if (!cancelled && canvas.current) {
        canvas.current.getContext('2d').drawImage(frame, 0, 0);
        setFailed(false);
      }
      frame.width = frame.height = 0;
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; };
  }, [title, body, image, placement, index, count]);
  return <>
    {!page.photo && <img className="vs-image-underlay" src={image} width={width} height={height} alt="" />}
    <canvas ref={canvas} width={width} height={height} role="img"
      aria-label={[title || 'Arte', body, description(page)].filter(Boolean).join('. ')} />
    {failed && <p role="alert" className="vs-view-error">A prévia não abriu. Escolha outra imagem ou reduza o texto.</p>}
  </>;
}

function Thumbnail({ page, number, selected, onSelect }) {
  const button = useRef(null);
  const [customUrl, setCustomUrl] = useState('');
  useEffect(() => {
    if (!page.photo) { setCustomUrl(''); return; }
    const url = URL.createObjectURL(page.photo);
    setCustomUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [page.photo]);
  useEffect(() => {
    if (!selected) return;
    const item = button.current;
    const strip = item.parentElement;
    const left = item.offsetLeft;
    if (left < strip.scrollLeft) strip.scrollLeft = left;
    else if (left + item.offsetWidth > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = left + item.offsetWidth - strip.clientWidth;
  }, [selected, number]);
  const src = page.photo ? customUrl : reference(page).thumb;
  return <button ref={button} type="button" aria-current={selected ? 'page' : undefined}
    aria-label={'Ir para a página ' + number + (page.title ? ', ' + page.title : '')} onClick={() => onSelect(page.id)}>
    {src && <img src={src} alt="" width="54" height="52" loading="lazy" />}<span>{number}</span>
  </button>;
}

function Preview({ draft, current, setCurrent, carousel, onExport, exportDisabled }) {
  const { pages, placement } = draft;
  const index = Math.max(0, pages.findIndex(page => page.id === current));
  const [viewport, embla] = useEmblaCarousel({ loop: false, watchDrag: carousel, watchSlides: false, duration: 18 });
  const order = pages.map(page => page.id).join(',');
  const currentIds = useRef([]);
  currentIds.current = pages.map(page => page.id);
  useEffect(() => {
    if (!embla) return;
    const select = () => setCurrent(currentIds.current[embla.selectedScrollSnap()]);
    embla.on('select', select);
    return () => { embla.off('select', select); };
  }, [embla, setCurrent]);
  useEffect(() => { if (embla) embla.reInit(); }, [embla, order]);
  useEffect(() => { if (embla && embla.selectedScrollSnap() !== index) embla.scrollTo(index, true); }, [embla, index, order]);
  return <div className={'vs-stage' + (placement === 'site' ? ' vs-landscape' : '') + (carousel ? ' vs-carousel' : '')}>
    <div className="vs-stage-bar">
      <div><span>Prévia</span><span>{sizes[placement].join(' × ')} px</span></div>
      <a className="vs-jump" href="#ajustes-da-arte">Editar</a>
      <button className="vs-download" type="button" disabled={exportDisabled} onClick={onExport}>
        <Download aria-hidden="true" />{carousel ? 'Baixar carrossel' : 'Baixar imagem'}</button>
    </div>
    <div className="vs-pasteboard">
      <div className="vs-print" ref={viewport} aria-label={carousel ? 'Prévia navegável do carrossel' : 'Prévia da imagem'}>
        <div className="vs-track">
          {pages.map((page, number) => <div className="vs-page" key={page.id} aria-hidden={index !== number}>
            {Math.abs(index - number) <= 1 && <Artwork page={page} placement={placement} index={number} count={pages.length} />}
          </div>)}
        </div>
      </div>
    </div>
    {carousel && <nav className="vs-pager" aria-label="Páginas do carrossel">
      <button type="button" aria-label="Página anterior" disabled={!index} onClick={() => setCurrent(pages[index - 1].id)}><ChevronLeft /></button>
      <span aria-live="polite">Página {index + 1} de {pages.length}</span>
      <button type="button" aria-label="Próxima página" disabled={index === pages.length - 1} onClick={() => setCurrent(pages[index + 1].id)}><ChevronRight /></button>
    </nav>}
    {carousel && <nav className="vs-filmstrip" aria-label="Miniaturas do carrossel">
      {pages.map((item, number) => <Thumbnail key={item.id} page={item} number={number + 1} selected={number === index} onSelect={setCurrent} />)}
    </nav>}
  </div>;
}

function VisualEditor({ kind, draft, ready, status, edit, retry, copy }) {
  const [current, setCurrent] = useState(draft.pages[0].id);
  const [busy, setBusy] = useState('');
  const [notice, setNotice] = useState('');
  const [confirmRemove, setConfirmRemove] = useState(false);
  const fileInput = useRef(null);
  const uploadId = useRef(0);
  const carousel = kind === 'carrossel';
  const index = Math.max(0, draft.pages.findIndex(page => page.id === current));
  const page = draft.pages[index];
  const update = transform => edit(kind, transform);
  const field = changes => update(doc => ({ ...doc, ...changes }));
  const patchPage = changes => update(doc => ({ ...doc, pages: doc.pages.map(item => item.id === page.id ? { ...item, ...changes } : item) }));
  const select = useCallback(id => { setCurrent(id); setConfirmRemove(false); setNotice(''); }, []);
  const label = carousel ? 'Página ' + (index + 1) : 'Imagem';
  const position = index === 0 ? 'Capa' : index === draft.pages.length - 1 ? 'Fechamento' : 'Conteúdo';
  const topic = draft.topic ?? page.title;

  function move(delta) {
    update(doc => {
      const pages = [...doc.pages];
      const from = pages.findIndex(item => item.id === page.id);
      if (from < 0 || !pages[from + delta]) return doc;
      [pages[from + delta], pages[from]] = [pages[from], pages[from + delta]];
      return { ...doc, pages };
    });
    select(page.id);
  }

  function addPage() {
    const next = blankPage();
    update(doc => {
      if (doc.pages.length >= maxPages) return doc;
      const pages = [...doc.pages];
      const from = pages.findIndex(item => item.id === page.id);
      pages.splice(from < 0 ? pages.length : from + 1, 0, next);
      return { ...doc, pages };
    });
    select(next.id);
  }

  function removePage() {
    update(doc => doc.pages.length <= 2 ? doc : { ...doc, pages: doc.pages.filter(item => item.id !== page.id) });
    select(draft.pages[index ? index - 1 : 1].id);
  }

  async function placeFile(file) {
    const request = ++uploadId.current;
    setNotice('');
    setBusy('imagem');
    try {
      const photo = await preparePhoto(file);
      if (request === uploadId.current) patchPage({ photo, photoName: file.name, alt: '' });
    } catch (error) {
      if (request === uploadId.current) setNotice(error.name === 'EncodingError' ? 'Não foi possível ler a imagem. Escolha outro arquivo PNG, JPG ou WebP.' : error.message);
    } finally {
      if (request === uploadId.current) setBusy('');
    }
  }

  async function exportFile(pdf) {
    setNotice('');
    setBusy('exportação');
    try {
      if (pdf) download(await carouselPdf(draft.pages, source), 'pauta-carrossel.pdf');
      else {
        const frame = await drawArtwork(page, source(page), draft.placement, index + 1, draft.pages.length);
        download(await png(frame), carousel ? 'pauta-pagina-' + (index + 1) + '.png' : 'pauta-imagem.png');
      }
      setNotice(pdf ? 'PDF preparado para download.' : 'PNG preparado para download.');
    } catch (error) {
      setNotice(error.message || 'Não foi possível exportar. Tente outra imagem.');
    } finally { setBusy(''); }
  }

  function copyBrief() {
    const { prompt } = buildImageBrief({ topic, direction: draft.direction, placement: draft.placement });
    const extra = carousel ? '\n\nEsta é a página ' + (index + 1) + ' de ' + draft.pages.length +
      ' do carrossel. Preserve a paleta e a direção da luz entre páginas. Conteúdo: ' + [page.title, page.body].filter(Boolean).join(' — ') : '';
    copy(prompt + extra, 'Briefing copiado. Cole na IA que você usa para criar imagens.');
  }

  return <section className="visual-studio" aria-label={carousel ? 'Editor de carrossel' : 'Editor de imagem'}>
    <Preview draft={draft} current={page.id} setCurrent={select} carousel={carousel}
      onExport={() => exportFile(carousel)} exportDisabled={!ready || Boolean(busy)} />
    <div className="vs-inspector" id="ajustes-da-arte" tabIndex={-1}>
      <div className="vs-heading"><h2>{carousel ? 'Editar carrossel' : 'Editar imagem'}</h2></div>
      <fieldset disabled={!ready} className="vs-controls">
        {carousel ? <div className="vs-pages">
          <div className="vs-row"><span className="vs-label">{label} · {position}</span>
            <button className="vs-plain" type="button" onClick={addPage} disabled={draft.pages.length >= maxPages}><Plus />Adicionar página</button></div>
          <div className="vs-page-tools">
            <button type="button" onClick={() => move(-1)} disabled={index === 0} aria-label="Mover página para antes"><ArrowLeft /></button>
            <button type="button" onClick={() => move(1)} disabled={index === draft.pages.length - 1} aria-label="Mover página para depois"><ArrowRight /></button>
            <button type="button" onClick={() => setConfirmRemove(true)} disabled={draft.pages.length <= 2} aria-label="Remover página"><Trash2 /></button>
          </div>
          {confirmRemove && <div className="vs-remove"><span>Remover a página {index + 1}?</span>
            <button type="button" onClick={() => setConfirmRemove(false)}>Manter</button>
            <button type="button" onClick={removePage}>Confirmar remoção</button></div>}
        </div> : <label className="vs-field"><span>Formato da imagem</span>
          <select value={draft.placement} onChange={e => field({ placement: e.target.value })}>
            <option value="post">Post vertical para LinkedIn</option><option value="site">Capa horizontal para site</option>
          </select></label>}
        <label className="vs-field"><span>Título na arte</span><input value={page.title} maxLength={100} onChange={e => patchPage({ title: e.target.value })} placeholder="Seu título" /></label>
        <label className="vs-field"><span>Texto de apoio</span><textarea value={page.body} maxLength={240} rows={2}
          onChange={e => patchPage({ body: e.target.value })} placeholder="Uma frase para completar a imagem" /></label>
        <div className="vs-sources">
          <ArtLibrary value={page.photo ? null : page.art} onSelect={id => {
            ++uploadId.current; setBusy(''); patchPage({ art: id, photo: null, photoName: '', alt: null });
          }} onGenerate={async ({ blob, alt, label: filename }) => {
            ++uploadId.current; setBusy(''); patchPage({ photo: blob, photoName: filename, alt: alt || '' });
          }} />
          <input ref={fileInput} className="vs-file" type="file" aria-label="Enviar imagem do dispositivo"
            accept="image/jpeg,image/png,image/webp" onChange={e => { const file = e.target.files?.[0]; e.target.value = ''; if (file) void placeFile(file); }} />
          <button className="vs-upload" type="button" disabled={Boolean(busy)} onClick={() => fileInput.current?.click()}><ImagePlus />{page.photo ? 'Trocar arquivo' : 'Usar meu arquivo'}</button>
          {page.photo && <span className="vs-filename">{page.photoName}</span>}
        </div>
        <details className="vs-details">
          <summary>Pedir uma imagem à minha IA <ChevronDown /></summary>
          <div><p>Copie o pedido para sua IA. Quando ela gerar a imagem, volte aqui e use “Usar meu arquivo”.</p>
            <label className="vs-field"><span>Assunto da imagem</span><input value={topic} maxLength={300} onChange={e => field({ topic: e.target.value })}/></label>
            <label className="vs-field"><span>Direção visual</span><textarea rows={3} value={draft.direction} maxLength={1200} onChange={e => field({ direction: e.target.value })} placeholder="Cena, luz, cores e referências" /></label>
            <button type="button" className="vs-upload" disabled={!topic.trim()} onClick={copyBrief}><Copy />Copiar pedido de imagem</button>
          </div>
        </details>
        <details className="vs-details">
          <summary>Texto alternativo <ChevronDown /></summary>
          <div><label className="vs-field"><span>Descrição para quem não vê a imagem</span><textarea value={description(page)} rows={2} maxLength={800}
            onChange={e => patchPage({ alt: e.target.value })} /></label>
            <button type="button" className="vs-upload" disabled={!description(page).trim()} onClick={() => copy(description(page), 'Descrição copiada para usar ao publicar a imagem.')}><Copy />Copiar descrição</button>
          </div>
        </details>
        {(carousel || draft.placement === 'site') && <div className="vs-export">
          {!carousel && draft.placement === 'site' && <SiteExport page={page} source={source(page)} alt={description(page)} />}
          {carousel && <button className="vs-upload" type="button" disabled={Boolean(busy)} onClick={() => exportFile(false)}>Baixar esta página em PNG</button>}
        </div>}
      </fieldset>
      <div className="vs-status">
        <span role="status">{notice || (busy ? 'Preparando arquivo…' : status === 'salvando' ? 'Salvando…' : status === 'salvo' ? 'Salvo neste navegador' : '')}</span>
        {status === 'indisponível' && <div role="alert">O navegador não salvou este projeto. Exporte seus arquivos antes de sair.
          <button type="button" onClick={() => retry(kind)}>Tentar salvar</button></div>}
      </div>
    </div>
  </section>;
}

export default function VisualStudio({ format, copy }) {
  const store = useVisualDrafts();
  if (format !== 'imagem' && format !== 'carrossel') return null;
  return <VisualEditor key={format} kind={format} draft={store.drafts[format]} ready={store.ready}
    status={store.status[format]} edit={store.edit} retry={store.retry} copy={copy} />;
}
