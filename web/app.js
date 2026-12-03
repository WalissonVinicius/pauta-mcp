import { MCP_URL } from './config.js';

const $ = (selector) => document.querySelector(selector);
const textField = $('#post-text');
const message = $('#message');
const draftKey = 'pauta.draft.v1';
const maxLength = 3000;
const repoUrl = 'https://github.com/WalissonVinicius/pauta-mcp';
const topics = {
  projeto: {
    detail: 'Conte como resolveu um problema e o que mudou.',
    questions: [
      'O que você queria resolver e para quem?',
      'Que decisão foi sua?',
      'O que mudou e como você percebeu?',
    ],
  },
  aprendizado: {
    detail: 'Mostre o que fez você mudar de ideia ou de prática.',
    questions: [
      'O que você acreditava antes?',
      'O que você tentou ou observou?',
      'O que passou a fazer diferente?',
    ],
  },
  oportunidade: {
    detail: 'Apresente o trabalho que você procura ou oferece.',
    questions: [
      'Que trabalho você procura ou oferece?',
      'Que experiência concreta se relaciona com ele?',
      'Como a pessoa interessada pode conversar com você?',
    ],
  },
};

let kind = 'projeto';
let incomingText;
let canSave = true;

function notice(text, error = false) {
  message.textContent = text;
  message.hidden = !text;
  message.classList.toggle('error', error);
}

function render() {
  const value = textField.value;
  const count = Array.from(value).length;
  const overLimit = count > maxLength;
  $('#preview-text').textContent = value;
  $('#preview-text').hidden = !value.trim();
  $('#empty-preview').hidden = !!value.trim();
  $('#text-count').textContent = count.toLocaleString('pt-BR') + ' / 3.000 caracteres';
  $('#text-error').hidden = !overLimit;
  textField.setAttribute('aria-invalid', String(overLimit));
  $('#copy').disabled = !value.trim() || overLimit;
  $('#discard').disabled = !value;
}

function saveDraft() {
  try {
    if (textField.value) localStorage.setItem(draftKey, textField.value);
    else localStorage.removeItem(draftKey);
    canSave = true;
  } catch {
    canSave = false;
  }
  $('#save-state').textContent = !canSave ? 'Somente nesta tela' :
    textField.value ? 'Salvo neste navegador' : 'Neste navegador';
}

function importDraft(value) {
  textField.value = value;
  saveDraft();
  render();
  notice('Rascunho recebido. Você pode editar o texto abaixo.');
}

function readReview() {
  if (!location.hash.startsWith('#p=')) return;
  const encoded = location.hash.slice(3);
  try {
    if (encoded.length > 70000 || !/^[a-zA-Z0-9_-]+$/.test(encoded)) throw new Error();
    const binary = atob(encoded.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const review = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (typeof review?.text !== 'string' || !review.text.trim() || Array.from(review.text).length > maxLength) throw new Error();
    if (textField.value && textField.value !== review.text) {
      incomingText = review.text;
      $('#import-dialog').showModal();
    } else {
      importDraft(review.text);
    }
  } catch {
    notice('Este link de revisão é inválido. Peça um novo link à sua IA ou cole o texto no editor.', true);
  }
  history.replaceState(history.state, '', location.pathname + location.search);
}

function instruction() {
  return [
    'Quero escrever um post para meu perfil no LinkedIn em português do Brasil.',
    'Roteiro escolhido: ' + kind + '.',
    'Faça uma pergunta por vez, adapte a próxima às minhas respostas e preserve meu jeito de falar.',
    ...topics[kind].questions.map((question, index) => (index + 1) + '. ' + question),
    'Monte um rascunho com até 3.000 caracteres usando somente os fatos que eu contar. Mostre o texto para eu revisar.',
    'Se você já tiver acesso ao conector MCP da Pauta, use prepare_review com o texto aprovado e me mostre o link de revisão. Caso contrário, entregue o texto pronto para copiar e colar no editor.',
    'Projeto: ' + repoUrl,
  ].join('\n');
}

async function copyText(value, successText) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
    } else {
      const field = document.createElement('textarea');
      const previousFocus = document.activeElement;
      field.value = value;
      field.className = 'clipboard-helper';
      document.body.append(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      previousFocus?.focus();
      if (!copied) throw new Error();
    }
    notice(successText);
  } catch {
    $('#manual-copy-text').value = value;
    $('#manual-copy-dialog').showModal();
    $('#manual-copy-text').select();
  }
}

document.querySelectorAll('[data-kind]').forEach((button) => {
  button.addEventListener('click', () => {
    kind = button.dataset.kind;
    document.querySelectorAll('[data-kind]').forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)));
    $('#topic-detail').textContent = topics[kind].detail;
    notice('');
  });
});
$('#copy-instructions').addEventListener('click', () => {
  copyText(instruction(), 'Roteiro copiado. Cole na conversa com a sua IA.');
});
$('#copy').addEventListener('click', () => {
  copyText(textField.value, 'Texto copiado. Abra o LinkedIn, cole o texto e revise antes de publicar.');
});
textField.addEventListener('input', () => {
  saveDraft();
  render();
  notice('');
});
document.querySelectorAll('[data-view]').forEach((button) => {
  button.addEventListener('click', () => {
    $('#preview').classList.toggle('mobile', button.dataset.view === 'mobile');
    document.querySelectorAll('[data-view]').forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)));
  });
});

$('#agent-open').addEventListener('click', () => $('#agent-dialog').showModal());
$('#privacy-open').addEventListener('click', () => $('#privacy-dialog').showModal());
$('#discard').addEventListener('click', () => $('#discard-dialog').showModal());
document.querySelectorAll('dialog .close').forEach((button) =>
  button.addEventListener('click', () => button.closest('dialog').close()));
$('#confirm-discard').addEventListener('click', () => {
  textField.value = '';
  saveDraft();
  render();
  $('#discard-dialog').close();
  textField.focus();
  notice('Rascunho descartado.');
});
$('#confirm-import').addEventListener('click', () => {
  if (incomingText) importDraft(incomingText);
  $('#import-dialog').close();
});
$('#import-dialog').addEventListener('close', () => { incomingText = undefined; });
if (MCP_URL) {
  $('#mcp-address').value = MCP_URL;
  $('#endpoint-row').hidden = false;
}

try {
  textField.value = localStorage.getItem(draftKey) || '';
  if (textField.value) $('#save-state').textContent = 'Salvo neste navegador';
} catch {
  $('#save-state').textContent = 'Somente nesta tela';
}
render();
readReview();
window.addEventListener('hashchange', readReview);
