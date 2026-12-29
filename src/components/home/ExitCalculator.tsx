'use client';

import { useEffect, useRef, useState } from 'react';
import QuoteForm from '@/components/inner/QuoteForm';
import { trackEvent } from '@/lib/analytics';
import type { IconName } from './icons';
import { Icon } from './parts';

const JOBS: { name: string; icon: IconName; ask: string; sizes: string[] }[] = [
  { name: 'Interior Painting', icon: 'interior', ask: 'How many rooms?', sizes: ['1 room', '2 rooms', '3 rooms', '4 rooms', 'Whole house'] },
  { name: 'Exterior Painting', icon: 'exterior', ask: 'How big is the house?', sizes: ['Under 1,500 sq ft', '1,500 to 2,500 sq ft', '2,500 to 4,000 sq ft', 'Over 4,000 sq ft'] },
  { name: 'Cabinet Painting', icon: 'cabinet', ask: 'How big is the kitchen?', sizes: ['Small kitchen', 'Medium kitchen', 'Large kitchen'] },
  { name: 'Popcorn Ceilings', icon: 'popcorn', ask: 'How many rooms?', sizes: ['1 to 2 rooms', '3 to 4 rooms', '5 or more rooms'] },
  { name: 'Stucco Painting', icon: 'stucco', ask: 'How big is the house?', sizes: ['Small home', 'Typical home', 'Large home'] },
  { name: 'Ceiling Painting', icon: 'ceiling', ask: 'How many rooms?', sizes: ['1 to 2 rooms', '3 to 4 rooms', '5 or more rooms'] },
  { name: 'Garage Painting', icon: 'garage', ask: 'What needs paint?', sizes: ['Walls and ceiling', 'Garage door', 'Everything'] },
  { name: 'Deck & Wood Staining', icon: 'deck', ask: 'What needs stain?', sizes: ['Fence or gate', 'Deck', 'Deck and fence'] },
];

/** Service, then size, then contact details. The lead email names both choices. */
export default function ExitCalculator({ onClose }: { onClose: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [job, setJob] = useState<(typeof JOBS)[number] | null>(null);
  const [size, setSize] = useState('');
  const step = !job ? 1 : !size ? 2 : 3;

  useEffect(() => {
    box.current?.showModal();
    trackEvent('exit_calculator_open');
  }, []);
  useEffect(() => title.current?.focus(), [step]);

  return (
    <dialog ref={box} className="rs-exit" aria-labelledby="rs-exit-title" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}>
      <div className="rs-exit__in">
        <button type="button" className="rs-exit__close" onClick={() => box.current?.close()} aria-label="Close"><Icon name="close" /></button>
        <div className="rs-exit__bar" role="img" aria-label={`Step ${step} of 3`}><span style={{ width: `${(step / 3) * 100}%` }} /></div>
        <h2 id="rs-exit-title" ref={title} tabIndex={-1}>{!job ? 'Before You Go, What Needs Paint?' : !size ? job.ask : 'Where Do We Send Your Price?'}</h2>
        {!job ? (
          <>
            <p>Three quick taps, then we price it for free after seeing the work.</p>
            <ul className="rs-exit__jobs">{JOBS.map((j) => <li key={j.name}><button type="button" onClick={() => setJob(j)}><Icon name={j.icon} />{j.name}</button></li>)}</ul>
          </>
        ) : !size ? (
          <>
            <p>{job.name}</p>
            <ul className="rs-exit__sizes">{job.sizes.map((s) => <li key={s}><button type="button" onClick={() => setSize(s)}>{s}</button></li>)}</ul>
            <button type="button" className="rs-exit__back" onClick={() => setJob(null)}>Back</button>
          </>
        ) : (
          <>
            <p>{job.name}, {size.toLowerCase()}</p>
            <QuoteForm service={`${job.name} (${size})`} form="Exit pop-up calculator" />
            <button type="button" className="rs-exit__back" onClick={() => setSize('')}>Back</button>
          </>
        )}
      </div>
    </dialog>
  );
}
