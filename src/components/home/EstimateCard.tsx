'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/constants';
import { trackEvent } from '@/lib/analytics';
import { sendLead } from '@/lib/lead';
import { formatPhoneInput } from '@/lib/utils';
import { HOME_SERVICES } from './content';
import { Icon } from './parts';

interface Day {
  value: string;
  top: string;
  num: string;
  month: string;
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const long = (value: string) => new Date(`${value}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

/** The next three working days. The office is closed on Sunday. */
function nextDays(): Day[] {
  const days: Day[] = [];
  const today = new Date();
  for (let i = 1; days.length < 3; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    if (d.getDay() === 0) continue;
    days.push({
      value: iso(d),
      top: i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      num: String(d.getDate()),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    });
  }
  return days;
}

type Errors = Partial<Record<'name' | 'phone' | 'zip' | 'service', string>>;

export default function EstimateCard({ form = 'Home page estimate card' }: { form?: string }) {
  const id = useId();
  const [days, setDays] = useState<Day[]>([]);
  const [day, setDay] = useState('');
  const [picking, setPicking] = useState(false);
  const [state, setState] = useState<'form' | 'sending' | 'sent' | 'email' | 'failed'>('form');
  const [errors, setErrors] = useState<Errors>({});
  const heading = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);

  // Dates depend on the visitor's clock, so they are filled in after the page loads.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setDays(nextDays()), []);
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [day, state]);

  const choose = (value: string) => {
    moved.current = true;
    setDay(value);
    setState('form');
    if (value) trackEvent('estimate_day_picked', { preferred_day: value });
  };
  const dayText = day === 'asap' ? 'As soon as possible' : day ? long(day) : '';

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
    if (!get('service')) found.service = 'Pick a service';
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      (el.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setState('sending');
    try {
      const result = await sendLead({ name: get('name'), phone: get('phone'), zip: get('zip'), service: get('service'), preferredDay: dayText }, form);
      if (result === 'sent') trackEvent('generate_lead', { form_used: form, service_name: get('service') });
      moved.current = true;
      setState(result);
    } catch {
      setState('failed');
    }
  }

  const field = (name: keyof Errors) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined,
  });
  const error = (name: keyof Errors) => (errors[name] ? <span className="rs-est__error" id={`${id}-${name}-error`}>{errors[name]}</span> : null);

  return (
    <div className="rs-est">
      <Image src="/images/home/stag-mark.png" alt="" width={335} height={500} sizes="70px" className="rs-est__mark" loading="eager" />
      {state === 'sent' || state === 'email' ? (
        <div className="rs-est__done" role="status">
          <p className="rs-est__title" ref={heading} tabIndex={-1}>{state === 'sent' ? 'Request Received' : 'Almost There'}</p>
          <p>{state === 'sent' ? `Thank you. We have you down for ${day === 'asap' ? 'the earliest opening' : dayText} and will call to confirm the time.` : 'Your email app should open with the details filled in. Press send there, or call us instead.'}</p>
          <a href={PHONE_HREF}>{PHONE_NUMBER}</a>
        </div>
      ) : !day ? (
        <>
          <p className="rs-est__title" ref={heading} tabIndex={-1}>Schedule Your <em>Estimate</em></p>
          <p className="rs-est__lead"><strong>Pick your preferred date</strong>We call to confirm a time that works for you.</p>
          <div className="rs-est__days">
            {(days.length ? days : [null, null, null]).map((d, i) => (
              <button key={d?.value ?? i} type="button" disabled={!d} onClick={() => d && choose(d.value)}>
                <span>{d?.top ?? '\u00a0'}</span><strong>{d?.num ?? '\u00a0'}</strong><span>{d?.month ?? '\u00a0'}</span>
              </button>
            ))}
          </div>
          <button type="button" className="rs-est__asap" onClick={() => choose('asap')}>
            <span className="rs-est__bolt"><Icon name="bolt" /></span>
            <span><strong>ASAP</strong>Earliest available opening</span>
            <Icon name="caret" className="rs-est__go" />
          </button>
          {picking ? (
            <label className="rs-est__pick">
              <span className="sr-only">Choose a date</span>
              <input type="date" min={days[0]?.value} autoFocus onKeyDown={(e) => { if (e.key === 'Enter' && e.currentTarget.value) choose(e.currentTarget.value); }} onBlur={(e) => { if (e.currentTarget.value && e.currentTarget.validity.valid) choose(e.currentTarget.value); }} />
            </label>
          ) : (
            <button type="button" className="rs-est__other" onClick={() => setPicking(true)}><Icon name="calendar" />Choose a different date</button>
          )}
        </>
      ) : (
        <form onSubmit={submit} noValidate>
          <p className="rs-est__title" ref={heading} tabIndex={-1}>Your <em>Details</em></p>
          <p className="rs-est__chosen">{dayText} <button type="button" onClick={() => choose('')}>Change</button></p>
          <div className="rs-est__field"><label htmlFor={`${id}-name`}>Name</label><input {...field('name')} autoComplete="name" />{error('name')}</div>
          <div className="rs-est__field"><label htmlFor={`${id}-phone`}>Phone</label><input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel-national" onInput={(e) => { e.currentTarget.value = formatPhoneInput(e.currentTarget.value); }} />{error('phone')}</div>
          <div className="rs-est__two">
            <div className="rs-est__field"><label htmlFor={`${id}-service`}>Service</label>
              <select {...field('service')} defaultValue=""><option value="" disabled>Select</option>{HOME_SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}<option>Other</option></select>{error('service')}
            </div>
            <div className="rs-est__field"><label htmlFor={`${id}-zip`}>ZIP</label><input {...field('zip')} inputMode="numeric" maxLength={5} autoComplete="postal-code" />{error('zip')}</div>
          </div>
          <input className="rs-est__hp" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button type="submit" className="rs-btn rs-btn--block" disabled={state === 'sending'}><span>{state === 'sending' ? 'Sending' : 'Request My Estimate'}</span><span className="rs-btn__puck"><Icon name="arrow" /></span></button>
          {state === 'failed' ? <p className="rs-est__error" role="alert">That did not send. Please try again or call {PHONE_NUMBER}.</p> : null}
        </form>
      )}
      <ul className="rs-est__foot">
        <li><Icon name="clock" />Takes 1 min</li>
        <li><Icon name="check" />Free estimate</li>
        <li><Icon name="phone" />We call you</li>
      </ul>
    </div>
  );
}
