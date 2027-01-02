'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { newsletterAPI } from '@/lib/api';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus('sending');
    try {
      await newsletterAPI.subscribe(email.trim());
      setEmail('');
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="crew-success relative mx-auto max-w-md overflow-hidden rounded-[20px] px-4 py-5">
        {/* The five slanted bars from the logo, racing across once. */}
        <div aria-hidden="true" className="crew-bars pointer-events-none absolute inset-0">
          {[0, 1, 2, 3, 4].map((bar) => (
            <span key={bar} style={{ top: `${12 + bar * 17}%`, animationDelay: `${bar * 70}ms` }} />
          ))}
        </div>
        <div className="crew-arrive mx-auto w-56">
          <Logo animated />
        </div>
        <p className="crew-arrive mt-3 text-lg font-semibold text-black dark:text-white">
          Welcome to the crew!
        </p>
      </div>
    );
  }

  const sending = status === 'sending';

  return (
    <>
      <form onSubmit={handleSubmit} className="crew-field mx-auto flex max-w-md items-stretch gap-1 p-1">
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Your email"
          aria-label="Email address"
          className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-black placeholder-gray-500 focus:outline-none dark:text-white sm:px-4"
          required
        />
        <button
          type="submit"
          disabled={sending}
          aria-label="Subscribe"
          title="Subscribe"
          className="crew-button group flex w-11 shrink-0 items-center justify-center"
        >
          <ArrowRight
            aria-hidden="true"
            className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${sending ? 'animate-pulse' : ''}`}
          />
        </button>
      </form>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-sm text-red-600 dark:text-red-400">
          We could not subscribe you just now. Please try again.
        </p>
      )}
    </>
  );
}
