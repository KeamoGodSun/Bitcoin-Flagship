'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Instagram, X, Zap } from 'lucide-react';
import { useWallet } from '@/components/wallet-provider';
import { StoryDrawer } from '@/components/story-drawer';
import { LnbitsModal } from '@/components/lnbits-modal';
import { stories, type Story } from '@/lib/stories';

type Mood = 'main' | 'community' | 'century';

const MOODS: { id: Mood; label: string; accent: string; soft: string }[] = [
  { id: 'main', label: 'Main Character', accent: '#FACC15', soft: 'rgba(250,204,21,0.16)' },
  { id: 'community', label: 'Community', accent: '#7F1D2D', soft: 'rgba(127,29,45,0.28)' },
  { id: 'century', label: '100 Years', accent: '#14532D', soft: 'rgba(20,83,45,0.32)' },
];

const NAV_ITEMS = [
  { num: '01', label: 'Home', href: '/', note: 'start here' },
  { num: '02', label: 'Learn', href: '/learn', note: 'free classes, real skills' },
  { num: '03', label: 'Earn', href: '/ps-takeaways', note: 'work & grow local' },
  { num: '04', label: 'Save', href: '/about', note: 'build your future', highlight: true },
  { num: '05', label: 'Enjoy', href: '/events', note: 'food, culture, community' },
  { num: '06', label: 'Our 100-Year Plan', href: '/about', note: 'built for generations' },
  { num: '07', label: 'Visit Us', href: '/contact', note: 'Mohlakeng, Randfontein' },
];

export function FlagshipNav() {
  const pathname = usePathname();
  const { openWallet } = useWallet();
  const [open, setOpen] = useState(false);
  const [mood, setMood] = useState<Mood>('main');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentContext, setPaymentContext] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('bf_mood') as Mood | null;
      if (saved && MOODS.some((m) => m.id === saved)) setMood(saved);
    } catch {}
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const activeMood = MOODS.find((m) => m.id === mood) ?? MOODS[0];

  const pickMood = (next: Mood) => {
    setMood(next);
    try {
      window.localStorage.setItem('bf_mood', next);
    } catch {}
  };

  return (
    <>
      <div className="fixed left-1/2 top-4 z-[80] w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
        <div
          className="flex items-center justify-between gap-3 rounded-full border px-3 py-2 shadow-2xl backdrop-blur"
          style={{ backgroundColor: '#0A0A0C', borderColor: '#FACC15', boxShadow: '0 12px 40px rgba(0,0,0,0.45)' }}
        >
          <Link href="/" className="flex items-center gap-2 rounded-full px-1 py-1" aria-label="Bitcoin Flagship home">
            <Image src="/logo.png" alt="Bitcoin Flagship logo" width={34} height={34} className="rounded-full" />
            <span className="hidden text-sm font-bold tracking-tight text-[#FAFAFA] sm:inline">
              <span style={{ color: '#FACC15' }}>₿</span> Flagship
            </span>
          </Link>

          <button
            type="button"
            aria-expanded={open}
            aria-haspopup="dialog"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-w-[96px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition"
            style={{
              backgroundColor: open ? activeMood.soft : '#111113',
              borderColor: activeMood.accent,
              color: '#FAFAFA',
            }}
          >
            {open ? <X className="h-4 w-4" style={{ color: '#FACC15' }} /> : null}
            {open ? 'Close' : 'Menu'}
          </button>

          <button
            type="button"
            aria-label="Open Bitcoin wallet"
            title="Open Bitcoin wallet"
            onClick={() => openWallet()}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition hover:scale-105"
            style={{ backgroundColor: '#FACC15', borderColor: '#FF6B00', color: '#0A0A0C' }}
          >
            <Zap className="h-5 w-5" strokeWidth={2.4} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[79] flex items-start justify-center px-4 pb-6 pt-24 sm:pt-28">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-black/55 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Flagship navigation"
            className="relative z-10 max-h-[calc(100vh-7rem)] w-full max-w-2xl overflow-y-auto rounded-3xl border p-5 shadow-2xl sm:p-7"
            style={{ backgroundColor: '#0A0A0C', borderColor: '#FACC15', color: '#FAFAFA' }}
          >
            <div className="flex items-start justify-between gap-4 border-b pb-4" style={{ borderColor: 'rgba(250,204,21,0.25)' }}>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: '#FF6B00' }}>
                  Bitcoin Flagship
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#FAFAFA]">
                  Find your way.
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="rounded-full border p-2 transition hover:bg-white/5"
                style={{ borderColor: 'rgba(250,204,21,0.35)', color: '#FACC15' }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-5 space-y-2" aria-label="Primary">
              {NAV_ITEMS.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={`${item.num}-${item.href}-${item.label}`}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-4 rounded-2xl border px-4 py-3 transition hover:translate-x-[2px]"
                    style={{
                      borderColor: item.highlight ? '#7F1D2D' : active ? activeMood.accent : 'rgba(250,204,21,0.22)',
                      backgroundColor: item.highlight ? 'rgba(127,29,45,0.35)' : active ? activeMood.soft : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="font-mono text-xs" style={{ color: '#FACC15' }}>{item.num}</span>
                      <span className="text-base font-semibold text-[#FAFAFA] sm:text-lg">{item.label}</span>
                    </div>
                    <span
                      className="shrink-0 text-right text-sm italic"
                      style={{ color: '#FACC15', fontFamily: '"Comic Sans MS", "Bradley Hand", "Segoe Script", cursive' }}
                    >
                      {item.note}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-6 border-t pt-5" style={{ borderColor: 'rgba(250,204,21,0.25)' }}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: '#FF6B00' }}>
                Support
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {stories.map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => {
                      setActiveStory(story);
                      setOpen(false);
                    }}
                    className="rounded-xl border px-4 py-3 text-left text-sm font-semibold text-[#FAFAFA] transition hover:bg-white/5"
                    style={{ borderColor: 'rgba(250,204,21,0.25)', backgroundColor: 'rgba(255,255,255,0.02)' }}
                  >
                    <span className="block" style={{ color: '#FACC15' }}>{story.label}</span>
                    <span className="mt-1 block text-xs font-normal text-[#FAFAFA]/75">{story.actionLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-5 border-t pt-5 sm:grid-cols-2" style={{ borderColor: 'rgba(250,204,21,0.25)' }}>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: '#FF6B00' }}>
                  Contact
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <a
                      href="https://instagram.com/bitcoinflagship"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      title="Instagram"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition hover:bg-white/5"
                      style={{ borderColor: 'rgba(250,204,21,0.35)', color: '#FACC15' }}
                    >
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a
                      href="https://x.com/bitcoinflagship"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      title="X"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition hover:bg-white/5"
                      style={{ borderColor: 'rgba(250,204,21,0.35)', color: '#FACC15' }}
                    >
                      <X className="h-5 w-5" />
                    </a>
                    <a
                      href="https://njump.me/npub1m6mumgwmzxsajvm0q5ey77ujnzgtf46vkrkspdadr9ky04p3xa9q57fkzu"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Nostr"
                      title="Nostr"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold transition hover:bg-white/5"
                      style={{ borderColor: 'rgba(250,204,21,0.35)', color: '#FACC15' }}
                    >
                      N
                    </a>
                  </div>
                  <a
                    href="mailto:hello@bitcoinflagship.com"
                    className="inline-flex rounded-xl border px-4 py-3 text-sm font-medium text-[#FAFAFA] transition hover:bg-white/5"
                    style={{ borderColor: 'rgba(250,204,21,0.25)' }}
                  >
                    hello@bitcoinflagship.com
                  </a>
                </div>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: '#FF6B00' }}>
                  Pick a mood
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {MOODS.map((m) => {
                    const selected = mood === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => pickMood(m.id)}
                        className="rounded-full border px-3 py-2 text-xs font-semibold transition"
                        style={{
                          borderColor: m.accent,
                          backgroundColor: selected ? m.accent : 'transparent',
                          color: selected ? (m.id === 'main' ? '#0A0A0C' : '#FAFAFA') : '#FAFAFA',
                        }}
                        aria-pressed={selected}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <StoryDrawer
        story={activeStory}
        onClose={() => setActiveStory(null)}
        onAction={(story) => {
          setActiveStory(null);
          setPaymentContext(story.label);
          setPaymentOpen(true);
        }}
      />
      <LnbitsModal open={paymentOpen} onOpenChange={setPaymentOpen} context={paymentContext} />
    </>
  );
}
