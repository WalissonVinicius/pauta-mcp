import { useState } from 'react';
import { Disclosure, DisclosureButton, DisclosurePanel, Radio, RadioGroup } from '@headlessui/react';
import { Check, ChevronDown, ClipboardCopy, PencilLine } from 'lucide-react';
import './revision/revision.css';

const goals = {
  encurtar: {
    label: 'Encurtar',
    hint: 'Cortar repetições e preservar o exemplo que sustenta a história.',
    prompt: 'Encurte meu post para o LinkedIn. Corte repetições e palavras dispensáveis. Mantenha a ideia central, os exemplos concretos e meu jeito de falar. Entregue uma versão mais curta, pronta para eu revisar.',
  },
  tom: {
    label: 'Soar mais natural',
    hint: 'Trocar frases genéricas por uma linguagem mais próxima da sua.',
    prompt: 'Revise o tom do meu post para o LinkedIn. Preserve minhas expressões, simplifique o que soar ensaiado e mantenha o nível de formalidade do original. Evite slogans e entregue uma versão que eu poderia dizer em voz alta.',
  },
  fatos: {
    label: 'Checar fatos',
    hint: 'Identificar números, nomes ou conclusões que precisam de uma fonte.',
    prompt: 'Revise as afirmações do meu post para o LinkedIn. Liste os trechos que precisam de fonte ou confirmação, explique o que conferir em cada um e faça uma pergunta objetiva quando faltar contexto. Diferencie relato pessoal de afirmação verificável. Só diga que confirmou algo se tiver consultado e citado uma fonte. Preserve meu rascunho.',
  },
};

export default function RevisionTools({ text, copy }) {
  const [selected, setSelected] = useState('encurtar');
  const goal = goals[selected];
  const hasText = Boolean(text.trim());

  function copyRevision() {
    const instructions = [
      goal.prompt,
      'Use apenas os fatos que forneci. Se faltar informação, sinalize a dúvida em vez de inventar detalhes.',
      'Meu rascunho começa na linha abaixo.',
      text,
    ].join('\n\n');
    return copy(instructions, 'Pedido de revisão copiado com o rascunho. Cole na conversa com a sua IA.');
  }

  return (
    <Disclosure as="section" className="revision-tools" id="revision-tools">
      <DisclosureButton className="revision-heading" id="revision-toggle">
        <PencilLine aria-hidden="true" />
        Revisar com minha IA
        <ChevronDown aria-hidden="true" className="revision-chevron" />
      </DisclosureButton>
      <DisclosurePanel className="revision-panel">
        <RadioGroup value={selected} onChange={setSelected} aria-label="Objetivo da revisão" className="revision-goals">
          {Object.entries(goals).map(([key, item]) => (
            <Radio as="button" type="button" key={key} value={key} data-revision-goal={key} className="revision-goal">
              {({ checked }) => <>{checked && <Check aria-hidden="true" />}{item.label}</>}
            </Radio>
          ))}
        </RadioGroup>
        <p className="revision-hint">{goal.hint}</p>
        <button type="button" id="copy-revision" className="revision-copy" disabled={!hasText} onClick={copyRevision}
          aria-describedby="revision-copy-info">
          <ClipboardCopy aria-hidden="true" /> Copiar pedido de revisão
        </button>
        <p id="revision-copy-info" className="revision-info">{hasText
          ? 'Ao copiar, o rascunho e o pedido vão para a área de transferência. Cole na sua IA.'
          : 'Escreva ou cole um rascunho para preparar o pedido.'}</p>
      </DisclosurePanel>
    </Disclosure>
  );
}
