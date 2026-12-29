'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';
import { sendLead } from '@/lib/lead';
import { formatPhoneInput } from '@/lib/utils';
import { Icon } from '@/components/home/parts';
import './inner.css';

type Errors = Partial<Record<'name' | 'phone' | 'zip', string>>;

/** Short quote form in the hero of the service and city pages. The page tells it which service and form name to report. */
export default function QuoteForm({ service, form }: { service: string; form: string }) {
  const id = useId();
  const [state, setState] = useState<'form' | 'sending' | 'sent' | 'email' | 'failed'>('form');
  const [errors, setErrors] = useState<Errors>({});
  const done = useRef<HTMLParagraphElement>(null);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    const get = (k: string) => String(data.get(k) ?? '').trim();
    if (get('botcheck')) return;
    const found: Errors = {};
    if (!get('name')) found.name = 'Enter your name';
    if (get('phone').replace(/\D/g, '').length < 10) found.phone = 'Enter a 10 digit phone number';
    if (!/^\d{5}$/.test(get('zip'))) found.zip = 'Enter a 5 digit ZIP';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (el.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setState('sending');
    try {
      const result = await sendLead({ name: get('name'), phone: get('phone'), email: get('email'), zip: get('zip'), service, preferredDay: '' }, form);
      if (result === 'sent') trackEvent('generate_lead', { form_used: form, service_name: service });
      setState(result);
      requestAnimationFrame(() => done.current?.focus());
    } catch {
      setState('failed');
    }
  }

  if (state === 'sent' || state === 'email') {
    return (
      <div className="rs-quote__done" role="status">
        <p ref={done} tabIndex={-1}><strong>{state === 'sent' ? 'Request Received' : 'Almost There'}</strong></p>
        <p>{state === 'sent' ? 'Thank you. We will call to set a time to see the work.' : 'Your email app should open with the details filled in. Press send there, or call us instead.'}</p>
        <a href={PHONE_HREF}>{PHONE_NUMBER}</a>
      </div>
    );
  }

  const field = (name: keyof Errors | 'email', label: string, extra: React.InputHTMLAttributes<HTMLInputElement>) => {
    const error = name === 'email' ? undefined : errors[name];
    return (
      <div className="rs-quote__field">
        <label className="sr-only" htmlFor={`${id}-${name}`}>{label}</label>
        <input id={`${id}-${name}`} name={name} placeholder={label} aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-${name}-error` : undefined} {...extra} />
        {error ? <span className="rs-est__error" id={`${id}-${name}-error`}>{error}</span> : null}
      </div>
    );
  };

  return (
    <form className="rs-quote" onSubmit={submit} noValidate>
      {field('name', 'Name', { autoComplete: 'name' })}
      {field('phone', 'Phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel-national', onInput: (e) => { e.currentTarget.value = formatPhoneInput(e.currentTarget.value); } })}
      {field('email', 'Email (optional)', { type: 'email', autoComplete: 'email' })}
      {field('zip', 'ZIP Code', { inputMode: 'numeric', maxLength: 5, autoComplete: 'postal-code' })}
      <input className="rs-est__hp" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="rs-btn rs-btn--block" disabled={state === 'sending'}>
        <span>{state === 'sending' ? 'Sending' : 'Get A Fast Quote'}</span><span className="rs-btn__puck"><Icon name="arrow" /></span>
      </button>
      {state === 'failed' ? <p className="rs-est__error" role="alert">That did not send. Please try again or call {PHONE_NUMBER}.</p> : null}
    </form>
  );
}
