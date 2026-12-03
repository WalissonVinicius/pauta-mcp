import { useState } from 'react';
import { Copy, Search } from 'lucide-react';
import { buildIdeaPrompt, buildPostPrompt, postTemplates } from '../../../supabase/functions/pauta-api/templates.js';

const formats = { texto: 'Texto', imagem: 'Imagem', carrossel: 'Carrossel' };
const groups = [...new Set(postTemplates.map(template => template.group))];
const suggestions = ['Notícias de tecnologia', 'Meu primeiro emprego', 'O que estou aprendendo', 'Bastidores do trabalho'];
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');

function Ideas({ onCopy }) {
  const [topic, setTopic] = useState('');
  const [audience, setAudience] = useState('');
  const [routine, setRoutine] = useState('semana');
  const prompt = buildIdeaPrompt({ topic, audience, routine });
  return <div className="idea-form">
    <h3>Sobre o que você poderia postar?</h3>
    <p>Escolha um tema ou deixe em branco. Sua IA vai sugerir {routine === 'semana' ? 'três posts para a semana' : 'um post para hoje'}.</p>
    <label>Assunto que você acompanha <span className="prompt-optional">Opcional</span><input value={topic} maxLength={300} onChange={e => setTopic(e.target.value)} placeholder="Ex.: tecnologia no dia a dia de quem programa" /></label>
    <div className="idea-suggestions" aria-label="Sugestões de assunto">
      {suggestions.map(s => <button type="button" key={s} aria-pressed={topic === s} onClick={() => setTopic(s)}>{s}</button>)}
    </div>
    <details className="idea-options">
      <summary>Personalizar público e frequência</summary>
      <label>Quem você quer alcançar? <span className="prompt-optional">Opcional</span>
        <input value={audience} onChange={e => setAudience(e.target.value)} maxLength={300} placeholder="Ex.: pessoas começando na minha área" />
      </label>
      <label>O que você quer preparar?<select value={routine} onChange={e => setRoutine(e.target.value)}>
        <option value="semana">Três ideias para a semana</option><option value="hoje">Uma publicação para hoje</option>
      </select></label>
    </details>
    <PromptOutput prompt={prompt} onCopy={onCopy} label="Copiar pedido de ideias" />
  </div>;
}

function PromptOutput({ prompt, onCopy, label }) {
  return <div className="prompt-output">
    <details><summary>Ler o prompt completo</summary><pre>{prompt}</pre></details>
    <button type="button" className="prompt-copy" onClick={() => onCopy(prompt)}><Copy aria-hidden="true" />{label}</button>
    <small>Cole na conversa com a IA que você já usa.</small>
  </div>;
}

function Models({ format: initialFormat, onCopy }) {
  const [format, setFormat] = useState(formats[initialFormat] ? initialFormat : 'texto');
  const [group, setGroup] = useState('');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('primeiro-post');
  const [notes, setNotes] = useState({});
  const results = postTemplates.filter(t => (!group || t.group === group) &&
    normalize([t.id, t.title, t.group, t.description].join(' ')).includes(normalize(query.trim())));
  const model = results.find(t => t.id === selected) || results[0];
  return <div className="prompt-models">
    <div className="prompt-filters">
      <label>Buscar modelo<span className="prompt-search"><Search aria-hidden="true" /><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ex.: notícia, vaga, tutorial" /></span></label>
      <label>Categoria<select value={group} onChange={e => setGroup(e.target.value)}>
        <option value="">Todas as categorias</option>{groups.map(g => <option key={g}>{g}</option>)}
      </select></label>
    </div>
    {!model ? <p className="no-prompts">Nenhum modelo encontrado. <button type="button" onClick={() => {setGroup(''); setQuery('');}}>Limpar filtros</button></p> :
      <div className="model-workspace">
        <label className="model-picker">Modelo de publicação <span className="prompt-optional">{results.length} disponíveis</span>
          <select value={model.id} onChange={e => setSelected(e.target.value)}>
            {results.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
        <p className="model-description">{model.description}</p>
        <label>{model.question} <span className="prompt-optional">Opcional</span>
          <textarea value={notes[model.id] || ''} maxLength={1200} rows={2} onChange={e => setNotes({ ...notes, [model.id]: e.target.value })} placeholder={model.example} />
        </label>
        <label>Preparar como<select value={format} onChange={e => setFormat(e.target.value)}>
          {Object.entries(formats).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
        </select></label>
        <PromptOutput prompt={buildPostPrompt(model.id, format, notes[model.id] || '')} onCopy={onCopy} label="Copiar prompt do modelo" />
      </div>}
  </div>;
}

export default function PromptBrowser({ format, onCopy }) {
  const [mode, setMode] = useState('ideias');
  return <>
    <div className="prompt-modes" role="group" aria-label="Como começar">
      <button type="button" aria-pressed={mode === 'ideias'} onClick={() => setMode('ideias')}>Estou sem ideias</button>
      <button type="button" aria-pressed={mode === 'modelos'} onClick={() => setMode('modelos')}>Modelos de post</button>
    </div>
    <div hidden={mode !== 'ideias'}><Ideas onCopy={onCopy} /></div>
    <div hidden={mode !== 'modelos'}><Models format={format} onCopy={onCopy} /></div>
  </>;
}
