'use client';

import { useId, useState } from 'react';
import { Icon } from './parts';

/** One answer open at a time, first one open, 400 ms slide. */
export default function Faq({ items, caret = false }: { items: { question: string; answer: string }[]; caret?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return items.map((f, i) => {
    const on = open === i;
    return (
      <div key={f.question} className={`rs-faq__item${on ? ' is-open' : ''}`}>
        <h3>
          <button type="button" aria-expanded={on} aria-controls={`${id}-${i}`} onClick={() => setOpen(on ? null : i)}>
            <Icon name={caret ? 'caret' : on ? 'minus' : 'plus'} /><span>{f.question}</span>
          </button>
        </h3>
        <div className="rs-faq__fold" id={`${id}-${i}`}><div><p>{f.answer}</p></div></div>
      </div>
    );
  });
}
