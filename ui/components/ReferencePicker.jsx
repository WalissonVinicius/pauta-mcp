import { useState } from 'react';
import { Check } from 'lucide-react';
import { Card } from './aceternity/focus-cards.tsx';
import './reference-picker.css';

export function ReferencePicker({ options, value, onChange }) {
  const [hovered, setHovered] = useState(null);
  return <div className="reference-picker">
    {options.map((option, index) =>
      <button type="button" key={option.value} aria-pressed={value === option.value}
        onClick={() => onChange(option.value)}>
        <span className="reference-picture" aria-hidden="true">
          <Card card={{ src: option.src, title: option.label }}
            index={index} hovered={hovered} setHovered={setHovered} />
          {value === option.value && <span className="reference-check"><Check /></span>}
        </span>
        <span className="reference-label">{option.label}</span>
      </button>)}
  </div>;
}
