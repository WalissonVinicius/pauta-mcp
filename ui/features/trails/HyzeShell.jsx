import { useEffect, useState } from 'react';
import { Button, CloseButton, Popover, PopoverButton, PopoverPanel } from '@headlessui/react';
import { ArrowRight, Bot, ChevronDown, FileText, LockKeyhole } from 'lucide-react';
import GuideButton from '../../components/GuideButton.jsx';
import brand from '../../../web/assets/mark.svg';

const editorDetails = {
  texto: 'Rascunho e prévia',
  imagem: 'Arte para baixar em PNG',
  carrossel: 'Páginas organizadas em PDF',
};

export function HyzeNavigation({ formats, followTrail }) {
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    function sync() {
      setFloating(previous => previous ? window.scrollY >= 24 : window.scrollY > 64);
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    return () => window.removeEventListener('scroll', sync);
  }, []);

  return <header className={'nav pauta-hyze-nav' + (floating ? ' is-float' : '')}>
    <div className="nav__in">
      <a className="brand" href="./" onClick={event => followTrail(event, 'inicio')} aria-label="Pauta, início">
        <img className="brand__mark" src={brand} width="26" height="26" alt="" /><span>Pauta</span>
      </a>
      <nav className="nav__menu" aria-label="Navegação principal">
        <Popover className={({ open }) => 'nav__dd' + (open ? ' is-open' : '')}>
          <PopoverButton className="nav__lk">Editores<ChevronDown className="nav__chev" aria-hidden="true" /></PopoverButton>
          <PopoverPanel className="mn mn--prod pauta-editors-menu">
            <div className="mn__col">
              <p className="mn__h">Criar no Pauta</p>
              {formats.map(({ key, label, icon: Icon }) =>
                <CloseButton as="a" key={key} href={'?formato=' + key} aria-label={label} className="mn__i"
                  onClick={event => followTrail(event, key)}>
                  <span className="mn__ic"><Icon aria-hidden="true" /></span>
                  <span className="mn__t"><b>{label}</b><small>{editorDetails[key]}</small></span>
                </CloseButton>
              )}
            </div>
            <CloseButton as="a" className="mn__card mn--prod pauta-menu-ia" href="?prompts=1#trilhas">
              <Bot aria-hidden="true" />
              <b>Prompts para IA</b>
              <small>Ideias e modelos para usar no seu chat.</small>
              <em>Abrir biblioteca<ArrowRight aria-hidden="true" /></em>
            </CloseButton>
          </PopoverPanel>
        </Popover>
        <a className="nav__lk pauta-nav-flow" href="#demonstracao">Ver o fluxo</a>
        <a className="nav__lk" href="#publicar">Como publicar</a>
      </nav>
      <div className="nav__cta">
        <a className="btn btn--ink btn--sm nav__go" href="?prompts=1#trilhas">Biblioteca de IA</a>
      </div>
    </div>
  </header>;
}

export function HyzeFooter({ formats, followTrail, showModal, repo }) {
  return <footer className="foot foot--so pauta-hyze-footer">
    <div className="wrap">
      <div className="foot__main">
        <a className="foot__logo" href="./" onClick={event => followTrail(event, 'inicio')}>
          <img src={brand} width="28" height="28" alt="" /><span>Pauta</span>
        </a>
        <nav className="foot__cols" aria-label="Rodapé">
          <div>
            <h2>Editores</h2>
            <ul>
              {formats.map(({ key, label }) => <li key={key}>
                <a href={'?formato=' + key} onClick={event => followTrail(event, key)}>{label}</a>
              </li>)}
            </ul>
          </div>
          <div>
            <h2>Para IA</h2>
            <ul>
              <li><a href="?prompts=1#trilhas">Biblioteca de prompts</a></li>
              <li><a href="./llms.txt"><FileText aria-hidden="true" />Instruções para agentes</a></li>
            </ul>
          </div>
          <div>
            <h2>Recursos</h2>
            <ul>
              <li><a href="#publicar">Publicação manual</a></li>
              <li><a href="#duvidas">Perguntas frequentes</a></li>
            </ul>
          </div>
          <div>
            <h2>Projeto</h2>
            <ul>
              <li><a href={repo} target="_blank" rel="noopener noreferrer">Projeto no GitHub</a></li>
              <li><GuideButton id="agent-open" onClick={() => showModal('agent')}>Guia do agente</GuideButton></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="foot__bottom">
        <ul className="foot__legal">
          <li><Button id="privacy-open" className="quiet" onClick={() => showModal('privacy')}>
            <LockKeyhole aria-hidden="true" />Privacidade dos arquivos
          </Button></li>
        </ul>
      </div>
    </div>
  </footer>;
}
