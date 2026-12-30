import { useLanguage } from '@/hooks/useLanguage';
import { useState, type FormEvent } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { email } from './Socials';

export default function ContactSection() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'invalid'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (
      !form.checkValidity() ||
      ['name', 'message', 'email'].some((key) => !String(data.get(key) || '').trim())
    ) {
      setStatus('invalid');
      (form.querySelector<HTMLElement>(':invalid') || form.querySelector('textarea'))?.focus();
      return;
    }
    setStatus('sending');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 18000);
    try {
      const res = await fetch('https://formspree.io/f/mykzyprj', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
        signal: controller.signal,
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('done');
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timeout);
    }
  }
  return (
    <section id="contact" className="wrap block-section two">
      <div>
        <h2>
          {t.talk}
          <span>.</span>
        </h2>
        <p className="bio">{t.invite}</p>
        <a className="direct" href={'mailto:' + email}>
          <Mail />
          <bdi dir="ltr">{email}</bdi>
        </a>
        <a className="direct" href="tel:+201006933534">
          <Phone />
          <bdi dir="ltr">+20 100 693 3534</bdi>
        </a>
      </div>
      <form
        noValidate
        onSubmit={submit}
        onChange={() => {
          if (status !== 'sending') setStatus('idle');
        }}
      >
        <label>
          {t.sender}
          <input
            name="name"
            dir="auto"
            autoComplete="name"
            required
            pattern=".*\S.*"
            disabled={status === 'sending'}
          />
        </label>
        <label>
          {t.email}
          <input
            name="email"
            dir="ltr"
            type="email"
            autoComplete="email"
            required
            disabled={status === 'sending'}
          />
        </label>
        <label>
          {t.message}
          <textarea rows={4} name="message" dir="auto" required disabled={status === 'sending'} />
        </label>
        <button className="pill violet" disabled={status === 'sending'}>
          <Send />
          {status === 'sending' ? t.sending : t.send}
        </button>
        <p role="status">
          {status === 'invalid'
            ? t.invalid
            : status === 'done'
              ? t.success
              : status === 'error'
                ? t.error
                : ''}
        </p>
      </form>
    </section>
  );
}
