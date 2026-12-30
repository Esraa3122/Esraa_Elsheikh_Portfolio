import { useState, type FormEvent } from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { email } from './Socials';

export default function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (['name', 'message', 'email'].some((key) => !String(data.get(key) || '').trim())) {
      setStatus('error');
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
          Let’s talk<span>.</span>
        </h2>
        <p className="bio">
          Have a mobile project or a Flutter role in mind? I’d love to hear about it.
        </p>
        <a className="direct" href={'mailto:' + email}>
          <Mail />
          {email}
        </a>
        <a className="direct" href="tel:+201006933534">
          <Phone />
          +20 100 693 3534
        </a>
      </div>
      <form
        onSubmit={submit}
        onChange={() => {
          if (status !== 'sending') setStatus('idle');
        }}
      >
        <label>
          Name
          <input
            name="name"
            autoComplete="name"
            required
            pattern=".*\S.*"
            disabled={status === 'sending'}
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={status === 'sending'}
          />
        </label>
        <label>
          Message
          <textarea rows={4} name="message" required disabled={status === 'sending'} />
        </label>
        <button className="pill violet" disabled={status === 'sending'}>
          <Send />
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <p role="status">
          {status === 'done'
            ? 'Thanks! Your message was sent.'
            : status === 'error'
              ? 'Couldn’t send your message. Check the fields or email me directly.'
              : ''}
        </p>
      </form>
    </section>
  );
}
