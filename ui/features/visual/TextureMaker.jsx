import { useEffect, useRef, useState } from 'react';
import { renderTexture } from './texture.js';

export default function TextureMaker({ onApply }) {
  const [shape, setShape] = useState('ondas');
  const [ink, setInk] = useState('#bba7ff');
  const [paper, setPaper] = useState('#211930');
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);
  const mounted = useRef(false);
  const signature = [shape, ink, paper].join('/');

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    let current = true;
    let url;
    setError('');
    const timer = setTimeout(async () => {
      try {
        const blob = await renderTexture(shape, ink, paper);
        if (current) {
          url = URL.createObjectURL(blob);
          setPreview({ blob, url, signature });
        }
      } catch {
        if (current) setError('O fundo não abriu. Experimente outra combinação.');
      }
    }, 60);
    return () => { current = false; clearTimeout(timer); if (url) URL.revokeObjectURL(url); };
  }, [shape, ink, paper, signature]);

  const ready = preview?.signature === signature;
  async function apply() {
    setApplying(true);
    try {
      await onApply({ blob: preview.blob, label: 'Fundo de ' + shape, alt: 'Padrão gráfico de ' + shape + ' em duas cores.' });
    } catch {
      if (mounted.current) setError('Não foi possível aplicar este fundo. Tente novamente.');
    } finally { if (mounted.current) setApplying(false); }
  }
  return <div className="texture-maker">
    <div className="texture-sample" aria-busy={!ready && !error}>
      {ready ? <img src={preview.url} width="1080" height="1350" alt={'Prévia do fundo de ' + shape} />
        : <span role="status">{error ? 'Prévia indisponível' : 'Preparando a prévia…'}</span>}
    </div>
    <div className="texture-settings">
      <label>Desenho<select value={shape} onChange={event => setShape(event.target.value)}>
        <option value="ondas">Ondas</option><option value="pontos">Pontos</option>
      </select></label>
      <div className="texture-colors">
        <label>Tinta<input type="color" value={ink} onChange={event => setInk(event.target.value)} /></label>
        <label>Papel<input type="color" value={paper} onChange={event => setPaper(event.target.value)} /></label>
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="button" disabled={!ready || applying} onClick={apply}>{applying ? 'Aplicando…' : 'Aplicar fundo'}</button>
    </div>
  </div>;
}
