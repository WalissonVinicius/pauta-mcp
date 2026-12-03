// Adapted from React Bits Stepper by David Haz. See NOTICE.md.
import React, { Fragment } from 'react';
import { domAnimation, LazyMotion, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { Check } from 'lucide-react';

const lineVariants = { incomplete: { width: 0 }, complete: { width: '100%' } };

function StepConnector({ isComplete, reduced }) {
  return <span className="ws-connector" aria-hidden="true">
    <m.span variants={lineVariants} initial={false}
      animate={isComplete ? 'complete' : 'incomplete'} transition={{ duration: reduced ? 0 : .28 }} />
  </span>;
}

export function Stepper({ questions, currentStep, onStepChange }) {
  const reduced = useReducedMotion();
  return <LazyMotion features={domAnimation}><nav className="ws-steps" aria-label="Etapas da oficina">
    {questions.map((question, index) => {
      const stepNumber = index + 1;
      const status = currentStep === stepNumber ? 'active' : currentStep < stepNumber ? 'inactive' : 'complete';
      return <Fragment key={question}>
        <button type="button" className="ws-step" data-status={status}
          aria-label={`Etapa ${stepNumber}. ${question}`}
          aria-current={status === 'active' ? 'step' : undefined} onClick={() => onStepChange(stepNumber)}>
          {status === 'complete' ? <Check aria-hidden="true" /> : stepNumber}
        </button>
        {stepNumber < questions.length && <StepConnector isComplete={currentStep > stepNumber} reduced={reduced} />}
      </Fragment>;
    })}
  </nav></LazyMotion>;
}
