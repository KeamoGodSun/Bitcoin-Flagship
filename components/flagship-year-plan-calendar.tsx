'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, Check, ChevronDown, Copy, MapPin, X } from 'lucide-react';

const ADDRESS = 'hello@bitcoinflagship.com';
type CalendarFilter = 'all' | 'past' | 'next' | 'plan' | 'milestones';
type EventEntry = { title: string; date?: string; endDate?: string; venue?: string; arms: string[] };
type MonthPlan = { name: string; color: string; events: EventEntry[] };

const plans: MonthPlan[] = [
  { name: 'January', color: '#92702f', events: [
    { title: 'Monthly Meet Up', date: '2027-01-26', venue: 'Market Theatre (54052)', arms: ['Community'] },
    { title: 'AuB Labs Kick-Off', arms: ['Education — AuB Labs'] },
    { title: 'B.A.S.E: Umbrel + LNbits', arms: ['Coding / Building — B.A.S.E Systems'] },
    { title: 'Start Fundraising: Cape Town Roadtrip', arms: ['Tours + Roadtrips', 'Media + Marketing'] },
    { title: 'Speaker deadline', date: '2027-02-01', arms: ['Conferences + Expos'] },
  ] },
  { name: 'February', color: '#356c69', events: [
    { title: 'Roadtrip Send-Off Meetup', date: '2027-02-06', arms: ['Community', 'Tours + Roadtrips'] },
    { title: 'Lightning Dev Bootcamp', date: '2027-02-09', endDate: '2027-02-12', arms: ['Education', 'Coding / Building'] },
    { title: 'Fundraising Drive Ends', date: '2027-02-20', arms: ['Media + Marketing'] },
    { title: 'Depart for Cape Town', date: '2027-02-25', arms: ['Tours + Roadtrips'] },
    { title: 'Adopting Bitcoin Cape Town', date: '2027-02-26', endDate: '2027-02-27', arms: ['Conferences + Expos', 'Tours + Roadtrips'] },
    { title: 'Return / Garden Route', date: '2027-02-28', arms: ['Tours + Roadtrips'] },
  ] },
  { name: 'March', color: '#687044', events: [
    { title: 'Monthly Meet Up (Cape Town Report-Back)', date: '2027-03-27', venue: 'Market Theatre (54052)', arms: ['Community', 'Tours + Roadtrips'] },
    { title: 'ESDIAC Launch — USSD eSIM Top-Up', arms: ['Coding / Building — B.A.S.E Systems'] },
    { title: 'AuB Labs Coding Module', arms: ['Education — AuB Labs', 'Coding / Building'] },
    { title: 'B.A.S.E V5 Update', arms: ['Coding / Building — B.A.S.E Systems'] },
  ] },
  { name: 'April', color: '#74516f', events: [
    { title: 'Meet Up with Carltonville Taxi Association', date: '2027-04-10', arms: ['Community'] },
    { title: 'My First Bitcoin Kick-Off', arms: ['Education — AuB Labs'] },
  ] },
  { name: 'May', color: '#8b657c', events: [
    { title: 'My First Bitcoin Continuation', arms: ['Education — AuB Labs'] },
    { title: 'Pizza Day + Movie Night', date: '2027-05-22', arms: ['Community', 'Media + Marketing'] },
  ] },
  { name: 'June', color: '#56636b', events: [
    { title: 'BTC Meet Up (Youth Day)', date: '2027-06-16', arms: ['Community', 'Education'] },
    { title: 'Regional BTC Conference (East Africa — TBD)', arms: ['Conferences + Expos', 'Tours + Roadtrips'] },
  ] },
  { name: 'July', color: '#304d77', events: [
    ...['2027-07-04', '2027-07-11', '2027-07-18'].map((date) => ({ title: 'Trezor Session (Sunday)', date, arms: ['Education', 'Community'] })),
    { title: 'Lightning Dev Bootcamp', date: '2027-07-20', endDate: '2027-07-24', arms: ['Education', 'Coding / Building'] },
    { title: 'Township Mining Indaba (Saturday)', date: '2027-07-25', arms: ['Mining', 'Conferences + Expos'] },
  ] },
  { name: 'August', color: '#85464b', events: [
    { title: "Beginning of Women's Month Campaign", date: '2027-08-01', arms: ['Media + Marketing', 'Community'] },
    { title: "Women's Empowerment Conference", date: '2027-08-29', arms: ['Conferences + Expos', 'Education'] },
  ] },
  { name: 'September', color: '#995b3d', events: [
    { title: 'Cold Wallet Workshop (Saturday)', date: '2027-09-18', arms: ['Education'] },
    { title: 'Hot Wallet Workshop + Tour (Sunday)', date: '2027-09-19', arms: ['Education', 'Tours + Roadtrips'] },
    { title: 'Staff Bootcamp / Team Building', date: '2027-09-28', arms: ['Coding / Building', 'Community'] },
  ] },
  { name: 'October', color: '#a65b32', events: [
    { title: 'Monthly Meet Up', date: '2027-10-26', venue: 'Market Theatre (54052)', arms: ['Community'] },
    { title: 'Hands-On BTC Bootcamp', arms: ['Education', 'Coding / Building'] },
  ] },
  { name: 'November', color: '#827766', events: [
    { title: 'Monthly Meet Up', date: '2027-11-27', venue: 'Market Theatre (54052)', arms: ['Community'] },
    { title: 'Depart for ABC 2027 Conference (TBD)', arms: ['Conferences + Expos', 'Tours + Roadtrips'] },
  ] },
  { name: 'December', color: '#456148', events: [
    { title: 'ABC 2027 Conference (Dates & City TBD)', arms: ['Conferences + Expos', 'Media + Marketing'] },
    { title: 'BTC Conference (Joburg)', arms: ['Conferences + Expos'] },
  ] },
];

const milestones: EventEntry[] = [
  { title: 'Johannesburg Lightning Developer Bootcamp (Completed)', date: '2026-02-01', endDate: '2026-02-28', arms: ['Education', 'Coding / Building'] },
  { title: 'HRF Bitcoin Development Fund Grant Submission – Solar & AuB Labs Center (Submitted)', date: '2026-10-01', endDate: '2026-10-31', arms: ['Mining', 'Education — AuB Labs'] },
  { title: 'My First Bitcoin Education Network General Assembly #39 (Upcoming)', date: '2026-12-10', arms: ['Education — AuB Labs', 'Conferences + Expos'] },
];

function monthStatus(year: number, month: number, now: Date) {
  const current = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const target = new Date(year, month, 1).getTime();
  return target < current ? 'PAST' : target === current ? 'LIVE / THIS MONTH' : 'UPCOMING';
}
function eventStatus(event: EventEntry, year: number, month: number, now: Date) {
  if (!event.date) return monthStatus(year, month, now);
  const start = new Date(`${event.date}T00:00:00`);
  const end = event.endDate ? new Date(`${event.endDate}T23:59:59`) : new Date(`${event.date}T23:59:59`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (end < today) return 'PAST';
  if (start <= now && end >= now) return 'LIVE / THIS MONTH';
  if (start.getFullYear() === now.getFullYear() && start.getMonth() === now.getMonth()) return 'LIVE / THIS MONTH';
  return 'UPCOMING';
}
function makeIcs(entries: EventEntry[], month: number) {
  const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, '\\$&').replace(/\n/g, '\\n');
  const dated = entries.filter((entry) => entry.date);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bitcoin Flagship//Year Plan//EN', 'CALSCALE:GREGORIAN'];
  for (const [index, entry] of dated.entries()) {
    const start = entry.date!.replace(/-/g, '');
    const end = entry.endDate ? new Date(new Date(`${entry.endDate}T00:00:00`).getTime() + 86400000).toISOString().slice(0, 10).replace(/-/g, '') : new Date(new Date(`${entry.date}T00:00:00`).getTime() + 86400000).toISOString().slice(0, 10).replace(/-/g, '');
    lines.push('BEGIN:VEVENT', `UID:flagship-${month}-${index}@bitcoinflagship.com`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`, `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:${esc(entry.title)}`, `LOCATION:${esc(entry.venue || 'Venue to be confirmed')}`, 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const blob = new Blob([`${lines.join('\r\n')}\r\n`], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = `bitcoin-flagship-${plans[month].name.toLowerCase()}-2027.ics`; a.click(); URL.revokeObjectURL(url);
}

export function FlagshipYearPlanCalendar() {
  const [filter, setFilter] = useState<CalendarFilter>('all');
  const [expanded, setExpanded] = useState<number | null>(null);
  const [mobileDrawer, setMobileDrawer] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const timer = window.setInterval(() => setNow(new Date()), 60_000); return () => window.clearInterval(timer); }, []);
  useEffect(() => { if (mobileDrawer === null) return; const close = (e: KeyboardEvent) => { if (e.key === 'Escape') setMobileDrawer(null); }; window.addEventListener('keydown', close); return () => window.removeEventListener('keydown', close); }, [mobileDrawer]);
  const currentDate = now ?? new Date();
  const labels: { id: CalendarFilter; label: string }[] = [
    { id: 'all', label: 'All' }, { id: 'past', label: 'Past' }, { id: 'next', label: 'Present / Next Up' }, { id: 'plan', label: '2027 Year Plan' }, { id: 'milestones', label: '2026 Milestones' },
  ];
  const visiblePlans = useMemo(() => plans.map((plan, index) => ({ plan, index, status: monthStatus(2027, index, currentDate) })).filter(({ status }) => filter !== 'past' || status === 'PAST').filter(({ status }) => filter !== 'next' || status !== 'PAST').filter(() => filter !== 'milestones'), [filter, currentDate]);
  const showPlan = filter !== 'milestones';
  const showMilestones = filter === 'all' || filter === 'past' || filter === 'next' || filter === 'milestones';
  const visibleMilestones = milestones.filter((event) => filter === 'past' ? eventStatus(event, 2026, event.date ? Number(event.date.slice(5, 7)) - 1 : 0, currentDate) === 'PAST' : filter === 'next' ? eventStatus(event, 2026, event.date ? Number(event.date.slice(5, 7)) - 1 : 0, currentDate) !== 'PAST' : true);

  const copyAddress = async () => {
    try { await navigator.clipboard.writeText(ADDRESS); } catch { const input = document.createElement('textarea'); input.value = ADDRESS; document.body.appendChild(input); input.select(); document.execCommand('copy'); input.remove(); }
    setCopied(true); window.setTimeout(() => setCopied(false), 1800);
  };
  const cardDetails = (plan: MonthPlan, index: number) => (
    <div className="space-y-3 border-t border-black/10 px-4 py-4 text-left text-zinc-900 sm:px-5">
      {plan.events.map((event, eventIndex) => {
        const status = eventStatus(event, 2027, index, currentDate);
        const dateLabel = event.date ? new Date(`${event.date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + (event.endDate ? `–${new Date(`${event.endDate}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : '') : 'Date to be confirmed';
        return <article key={`${event.title}-${eventIndex}`} className="rounded-lg border border-black/10 bg-white/55 p-3">
          <div className="flex flex-wrap items-start justify-between gap-2"><h4 className="font-semibold">{event.title}</h4><span className="shrink-0 rounded-full bg-black/5 px-2 py-1 text-[10px] font-bold tracking-wide">{status}</span></div>
          <p className="mt-1 text-xs text-zinc-700">{dateLabel}</p>
          {event.venue && <p className="mt-1 flex items-center gap-1 text-xs text-zinc-700"><MapPin className="h-3 w-3" />{event.venue}</p>}
          <div className="mt-2 flex flex-wrap gap-1">{event.arms.map((arm) => <span key={arm} className="rounded-full border border-black/15 px-2 py-0.5 text-[10px]">{arm}</span>)}</div>
        </article>;
      })}
      <div className="flex flex-wrap gap-2 pt-2">
        <a href={`mailto:${ADDRESS}?subject=${encodeURIComponent(`RSVP — ${plan.name} 2027 Flagship events`)}`} className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">RSVP / Register</a>
        <button type="button" onClick={copyAddress} className="inline-flex items-center gap-1 rounded-full border border-zinc-800/30 px-4 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600">{copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}{copied ? 'Copied' : 'Sponsor with Sats'}</button>
        <button type="button" onClick={() => makeIcs(plan.events, index)} className="inline-flex items-center gap-1 rounded-full border border-zinc-800/30 px-4 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"><CalendarDays className="h-3 w-3" />Add to Calendar (.ics)</button>
      </div>
      <p className="text-[11px] text-zinc-600">Lightning Address: {ADDRESS}</p>
    </div>
  );

  return <section id="calendar" className="scroll-mt-24 border-y border-border/60 bg-card/25">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-bitcoin">03 / Calendar</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-3xl sm:text-4xl">Flagship Year Plan &amp; Events Calendar</h2><p className="mt-2 max-w-2xl text-sm text-muted-foreground">A living roadmap for the Flagship community. Proposed dates and venues may change; details marked TBD are not confirmed.</p></div><span className="rounded-full border border-bitcoin/30 px-3 py-1 text-xs text-bitcoin">Status updates with today&apos;s date</span></div>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Filter calendar"><span className="sr-only">Filter calendar</span>{labels.map(({ id, label }) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => { setFilter(id); setExpanded(null); setMobileDrawer(null); }} className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bitcoin ${filter === id ? 'border-bitcoin bg-bitcoin text-background' : 'border-border bg-background text-muted-foreground hover:border-bitcoin/50 hover:text-foreground'}`}>{label}</button>)}</div>
      {showMilestones && <div className="mt-10"><div className="mb-4 flex items-center gap-3"><h3 className="text-xl">2026 Milestones</h3><span className="h-px flex-1 bg-border" /></div><div className="grid gap-3 md:grid-cols-3">{visibleMilestones.map((event) => { const month = Number(event.date!.slice(5, 7)) - 1; const status = eventStatus(event, 2026, month, currentDate); return <article key={event.title} className="paper-sheet rounded-xl border border-border p-4"><div className="flex items-start justify-between gap-2"><h4 className="font-semibold">{event.title}</h4><span className="shrink-0 rounded-full border border-border px-2 py-1 text-[10px] font-bold">{status}</span></div><p className="mt-2 text-xs text-muted-foreground">{new Date(`${event.date}T12:00:00`).toLocaleDateString('en-GB', { month: 'long', day: event.date!.endsWith('01') ? undefined : 'numeric', year: 'numeric' })}</p><div className="mt-3 flex flex-wrap gap-1">{event.arms.map((arm) => <span key={arm} className="rounded-full border border-bitcoin/25 px-2 py-0.5 text-[10px] text-bitcoin">{arm}</span>)}</div></article>; })}</div></div>}
      {showPlan && <><div className="mt-12 mb-4 flex items-center gap-3"><h3 className="text-xl">2027 Year Plan</h3><span className="h-px flex-1 bg-border" /></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{visiblePlans.map(({ plan, index, status }) => <article key={plan.name} className="paper-sheet overflow-hidden rounded-xl border border-border shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-0.5"><button type="button" aria-expanded={expanded === index} aria-controls={`month-detail-${index}`} onClick={() => { setExpanded(expanded === index ? null : index); if (window.matchMedia('(max-width: 767px)').matches) setMobileDrawer(index); }} className="w-full text-left focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-[-4px] focus-visible:outline-bitcoin"><span className="flex items-center justify-between gap-2 px-4 py-4 text-white" style={{ backgroundColor: plan.color }}><span><span className="block font-display text-2xl">{plan.name}</span><span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.18em] opacity-90">{status}</span></span><ChevronDown className={`h-5 w-5 transition-transform ${expanded === index ? 'rotate-180' : ''}`} /></span><span className="block px-4 py-3 text-xs text-muted-foreground">{plan.events.length} roadmap items · select to expand</span></button>{expanded === index && <div id={`month-detail-${index}`} className="hidden md:block">{cardDetails(plan, index)}</div>}</article>)}</div><div className="mt-6 border border-bitcoin/30 bg-bitcoin/10 px-4 py-3 text-center text-xs font-bold tracking-[0.12em] text-bitcoin sm:text-sm">NOTE: 54052 MONTHLY MEET UP @ THE MARKET THEATRE</div></>}
    </div>
    {mobileDrawer !== null && <div className="fixed inset-0 z-[90] flex items-end bg-black/65 backdrop-blur-sm md:hidden" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setMobileDrawer(null); }}><div role="dialog" aria-modal="true" aria-labelledby="calendar-drawer-title" className="paper-sheet max-h-[88dvh] w-full overflow-y-auto rounded-t-2xl border border-border shadow-2xl"><div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-[#eee8d8] px-4 py-3"><div><span className="text-[10px] uppercase tracking-[0.18em] text-zinc-600">2027 Year Plan</span><h2 id="calendar-drawer-title" className="text-xl text-zinc-900">{plans[mobileDrawer].name}</h2></div><button type="button" autoFocus onClick={() => setMobileDrawer(null)} aria-label="Close month details" className="rounded-full p-2 text-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-bitcoin"><X className="h-5 w-5" /></button></div>{cardDetails(plans[mobileDrawer], mobileDrawer)}</div></div>}
  </section>;
}
