import { useEffect, useRef, useState } from 'react';
import { createStore, getMany, update } from 'idb-keyval';

const formats = ['imagem', 'carrossel'];
export const maxPages = 12;
const page = (id, title, body, art) => ({ id, title, body, art, alt: null, photo: null });
export const firstDrafts = {
  imagem: { placement: 'post', direction: '', pages: [page('original', 'O tempo da imagem', '', 'camera')] },
  carrossel: { placement: 'post', direction: '', pages: [
    page('capa', 'Três olhares sobre a forma', '', 'camera'),
    page('meio', 'Linhas e espaço', 'A arquitetura convida a observar o que existe entre as formas.', 'arquitetura'),
    page('fim', 'Da lente ao papel', 'Que detalhe você mostraria em primeiro plano?', 'impressao'),
  ] },
};

export function blankPage() {
  return page(crypto.randomUUID(), '', '', 'camera');
}

let store;
const localStore = () => store ??= createStore('pauta-visual-v1', 'projetos');

// Apply field edits to the latest stored project so separate tabs can edit different pages.
export function useVisualDrafts() {
  const [drafts, setDrafts] = useState(firstDrafts);
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState({ imagem: '', carrossel: '' });
  const pending = useRef({ imagem: [], carrossel: [] });
  const saving = useRef({ imagem: false, carrossel: false });

  useEffect(() => {
    let visible = true;
    (async () => {
      try {
        const [image, carousel] = await getMany(formats, localStore());
        if (visible) setDrafts({ imagem: image || firstDrafts.imagem, carrossel: carousel || firstDrafts.carrossel });
      } catch {
        if (visible) setStatus({ imagem: 'indisponível', carrossel: 'indisponível' });
      } finally {
        if (visible) setReady(true);
      }
    })();
    return () => { visible = false; };
  }, []);

  async function flush(kind) {
    const queue = pending.current[kind];
    if (saving.current[kind] || !queue.length) return;
    saving.current[kind] = true;
    setStatus(s => ({ ...s, [kind]: 'salvando' }));
    try {
      while (queue.length) {
        const batch = queue.slice();
        let stored;
        await update(kind, latest => {
          stored = batch.reduce((doc, edit) => edit(doc), latest || firstDrafts[kind]);
          return stored;
        }, localStore());
        queue.splice(0, batch.length);
        if (!queue.length) setDrafts(d => ({ ...d, [kind]: stored }));
      }
      setStatus(s => ({ ...s, [kind]: 'salvo' }));
    } catch {
      setStatus(s => ({ ...s, [kind]: 'indisponível' }));
    } finally {
      saving.current[kind] = false;
    }
  }

  function edit(kind, transform) {
    pending.current[kind].push(transform);
    setDrafts(d => ({ ...d, [kind]: transform(d[kind]) }));
    void flush(kind);
  }
  function retry(kind) {
    if (!pending.current[kind].length) pending.current[kind].push(doc => doc);
    void flush(kind);
  }
  return { drafts, ready, status, edit, retry };
}
