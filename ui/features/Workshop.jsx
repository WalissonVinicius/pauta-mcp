import React, { lazy, Suspense, useRef, useState } from 'react';
import { Button, Field, Label, Textarea } from '@headlessui/react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, ArrowRight, Copy, NotebookPen, Trash2, X } from 'lucide-react';
import { guides } from '../../supabase/functions/pauta-api/mcp.js';
import './workshop/workshop.css';

const Stepper = lazy(() => import('./workshop/Stepper.jsx').then(module => ({ default: module.Stepper })));

const names = { projeto: 'Projeto', aprendizado: 'Aprendizado', oportunidade: 'Oportunidade' };
const storageKey = kind => 'pauta.workshop.v1.' + kind;
const emptyDraft = () => ({ step: 1, answers: ['', '', ''] });

function readDraft(kind) {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey(kind)));
    if (Number.isInteger(value?.step) && value.step >= 1 && value.step <= 3 &&
        Array.isArray(value.answers) && value.answers.length === 3 &&
        value.answers.every(answer => typeof answer === 'string')) return value;
  } catch { /* Storage is optional. */ }
  return emptyDraft();
}

function makePrompt(kind, answers) {
  const notes = guides[kind].questions.flatMap((question, index) =>
    answers[index].trim() ? [question + '\n' + answers[index].trim()] : []);
  return [
    'Ajude-me a escrever um post para o LinkedIn sobre ' + kind + ', em português do Brasil.',
    'Estas são minhas anotações. Use os fatos que contei, mantenha meu jeito de falar e me pergunte se faltar algo importante.',
    ...notes,
    'Mostre um rascunho com até 3.000 caracteres para eu revisar.',
  ].join('\n\n');
}

export default function Workshop({ kind, copy }) {
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState(() => Object.fromEntries(Object.keys(guides).map(topic => [topic, readDraft(topic)])));
  const [canSave, setCanSave] = useState(true);
  const [clearing, setClearing] = useState(false);
  const answerField = useRef(null);
  const questions = guides[kind].questions;
  const { answers, step } = notes[kind];
  const hasNotes = answers.some(answer => answer.trim());

  function update(next, remove = false) {
    setNotes(previous => ({ ...previous, [kind]: next }));
    try {
      if (remove) sessionStorage.removeItem(storageKey(kind));
      else sessionStorage.setItem(storageKey(kind), JSON.stringify(next));
      setCanSave(true);
    } catch { setCanSave(false); }
  }

  function goTo(nextStep) {
    if (nextStep !== step) update({ answers, step: nextStep });
    answerField.current?.focus();
  }

  function changeOpen(next) {
    setOpen(next);
    setClearing(false);
  }

  return <Dialog.Root open={open} onOpenChange={changeOpen}>
    <Dialog.Trigger asChild><Button type="button" className="ws-launch" id="workshop-open">
      <NotebookPen aria-hidden="true" />Montar meu roteiro
    </Button></Dialog.Trigger>
    <Dialog.Portal>
      <Dialog.Overlay className="ws-overlay" />
      <Dialog.Content className="ws-dialog" onOpenAutoFocus={event => {
        event.preventDefault(); answerField.current?.focus({ preventScroll: true });
      }}>
        <div className="ws-top">
          <div>
            <span className="ws-kind"><NotebookPen aria-hidden="true" />{names[kind]}</span>
            <Dialog.Title>Monte seu roteiro</Dialog.Title>
          </div>
          <Dialog.Close asChild><Button type="button" className="ws-close" aria-label="Fechar oficina"><X /></Button></Dialog.Close>
        </div>
        <Dialog.Description className="ws-intro">Anote o que quer contar. No fim, leve as respostas para sua IA.</Dialog.Description>
        <Suspense fallback={<div className="ws-steps" aria-hidden="true" style={{ height: '2.5rem' }} />}>
          <Stepper questions={questions} currentStep={step} onStepChange={goTo} />
        </Suspense>
        <Field className="ws-field">
          <span className="ws-index" aria-live="polite">Pergunta {step} de {questions.length}</span>
          <Label>{questions[step - 1]}</Label>
          <Textarea ref={answerField} value={answers[step - 1]} rows={4} placeholder="Escreva com as suas palavras…"
            onChange={event => update({ step, answers: answers.map((answer, index) =>
              index === step - 1 ? event.target.value : answer) })} />
        </Field>
        <div className="ws-navigation">
          {step > 1 && <Button type="button" className="ws-back" onClick={() => goTo(step - 1)}>
            <ArrowLeft aria-hidden="true" />Voltar
          </Button>}
          {step === questions.length
            ? <Button type="button" className="ws-next" disabled={!hasNotes} onClick={() => {
                changeOpen(false);
                copy(makePrompt(kind, answers), 'Respostas copiadas. Cole o roteiro na conversa com a sua IA.');
              }}><Copy aria-hidden="true" />Copiar roteiro para minha IA</Button>
            : <Button type="button" className="ws-next" onClick={() => goTo(step + 1)}>
                Próxima pergunta<ArrowRight aria-hidden="true" />
              </Button>}
        </div>
        <div className="ws-storage">
          {clearing ? <>
            <span>Apagar as respostas de {names[kind].toLowerCase()}?</span>
            <div><Button type="button" onClick={() => setClearing(false)}>Manter</Button>
              <Button type="button" onClick={() => { update(emptyDraft(), true); setClearing(false); answerField.current?.focus(); }}>Apagar respostas</Button></div>
          </> : <>
            <span>{canSave ? 'Suas respostas ficam nesta aba.' : 'O navegador bloqueou o salvamento nesta aba.'}</span>
            {hasNotes && <Button type="button" onClick={() => setClearing(true)}><Trash2 aria-hidden="true" />Limpar respostas</Button>}
          </>}
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}
