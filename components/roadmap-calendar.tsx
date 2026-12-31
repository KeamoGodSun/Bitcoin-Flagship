'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarDays, Check, ChevronDown, Copy, MapPin, Sparkles, Zap } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import {
  allRoadmapEvents,
  classifyRoadmapEvent,
  getNextRoadmapEvent,
  milestones2026,
  months2027,
  roadmapFilters,
  type RoadmapEvent,
  type RoadmapFilter,
  type RoadmapMonth,
  type RoadmapStatus,
} from '@/lib/roadmap';
import { cn } from '@/lib/utils';

const PAPER_STYLE = {
  backgroundColor: '#f4efe5',
  backgroundImage:
    'repeating-linear-gradient(0deg, rgba(24, 18, 8, 0.035) 0px, rgba(24, 18, 8, 0.035) 1px, transparent 1px, transparent 4px), radial-gradient(circle at 20% 0%, rgba(255, 255, 255, 0.7), transparent 45%)',
};

function StatusChip({ status, onPaper = false }: { status: RoadmapStatus; onPaper?: boolean }) {
  const label = status === 'past' ? 'PAST' : status === 'live' ? 'LIVE / THIS MONTH' : 'UPCOMING';

  const paperClass =
    status === 'past'
      ? 'border-stone-300 bg-stone-200/80 text-stone-600'
      : status === 'live'
        ? 'border-emerald-300 bg-emerald-100 text-emerald-800'
        : 'border-amber-300 bg-amber-100 text-amber-800';

  const darkClass =
    status === 'past'
      ? 'border-border bg-muted/50 text-muted-foreground'
      : status === 'live'
        ? 'border-bitcoin/60 bg-bitcoin/15 text-bitcoin'
        : 'border-bitcoin/30 bg-bitcoin/10 text-bitcoin';

  return (
    <span
      className={cn(
        'shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]',
        onPaper ? paperClass : darkClass
      )}
    >
      {label}
    </span>
  );
}

function ArmTags({ arms, onPaper = false }: { arms: string[]; onPaper?: boolean }) {
  return (
    <div className="mt-2 flex flex-wrap gap-1">
      {arms.map((arm) => (
        <span
          key={arm}
          className={cn(
            'rounded-sm border px-1.5 py-0.5 text-[10px] font-medium',
            onPaper
              ? 'border-stone-300 bg-white/50 text-stone-600'
              : 'border-border bg-card text-muted-foreground'
          )}
        >
          {arm}
        </span>
      ))}
    </div>
  );
}

function SponsorButton({
  id,
  copiedKey,
  onCopy,
  onPaper = false,
}: {
  id: string;
  copiedKey: string | null;
  onCopy: (key: string) => void;
  onPaper?: boolean;
}) {
  const copied = copiedKey === id;

  return (
    <div className={cn('mt-4 flex flex-wrap items-center gap-2 border-t pt-3', onPaper ? 'border-stone-300/80' : 'border-border/60')}>
      <button
        type="button"
        onClick={() => onCopy(id)}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition-colors',
          onPaper
            ? 'border-stone-400 bg-white/60 text-stone-800 hover:border-amber-600 hover:text-amber-800'
            : 'border-bitcoin/40 bg-bitcoin/10 text-bitcoin hover:bg-bitcoin hover:text-background'
        )}
        aria-label={`Copy ${siteConfig.lightningAddress} to support or sponsor via Lightning`}
      >
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
        {copied ? 'Copied' : 'Support / Sponsor via Lightning'}
      </button>
      <span className={cn('font-mono text-[10px]', onPaper ? 'text-stone-500' : 'text-muted-foreground')}>
        {siteConfig.lightningAddress}
      </span>
    </div>
  );
}

function MonthCard({
  month,
  open,
  onToggle,
  statusFor,
  copiedKey,
  onCopy,
}: {
  month: RoadmapMonth;
  open: boolean;
  onToggle: (key: string) => void;
  statusFor: (event: RoadmapEvent) => RoadmapStatus;
  copiedKey: string | null;
  onCopy: (key: string) => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = `roadmap-panel-${month.key}`;

  return (
    <article
      className="overflow-hidden rounded-sm border shadow-[0_1px_0_rgba(0,0,0,0.06),0_18px_40px_-30px_rgba(0,0,0,0.9)]"
      style={{ ...PAPER_STYLE, borderColor: `${month.accent}55` }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.stopPropagation();
          onToggle(month.key);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onToggle(month.key)}
        className="flex w-full items-center justify-between gap-3 border-l-4 px-4 py-3.5 text-left transition-colors hover:brightness-[0.98]"
        style={{ backgroundColor: month.tint, borderLeftColor: month.accent }}
      >
        <span className="min-w-0">
          <span className="block font-display text-xl leading-tight" style={{ color: month.accent }}>
            {month.name} <span className="text-sm font-normal opacity-70">2027</span>
          </span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-600">
            {month.events.length} items
          </span>
        </span>
        <ChevronDown
          className={cn('h-5 w-5 shrink-0 transition-transform duration-200', open && 'rotate-180')}
          style={{ color: month.accent }}
          aria-hidden="true"
        />
      </button>

      <div id={panelId} hidden={!open} className="px-4 pb-4 pt-3">
        <ul className="space-y-3">
          {month.events.map((event) => {
            const status = statusFor(event);
            return (
              <li key={event.id} className="border-l-2 pl-3" style={{ borderLeftColor: `${month.accent}66` }}>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
                    style={{ color: month.accent }}
                  >
                    {event.dateLabel}
                  </span>
                  <StatusChip status={status} onPaper />
                </div>
                <p className="mt-1 text-sm font-semibold leading-snug text-stone-900">{event.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-stone-600">{event.detail}</p>
                {event.venue ? (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-stone-600">
                    <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {event.venue}
                  </p>
                ) : null}
                <ArmTags arms={event.arms} onPaper />
              </li>
            );
          })}
        </ul>

        <SponsorButton id={`month-${month.key}`} copiedKey={copiedKey} onCopy={onCopy} onPaper />
      </div>
    </article>
  );
}

function FlatEventCard({
  event,
  status,
}: {
  event: RoadmapEvent;
  status: RoadmapStatus;
}) {
  return (
    <article className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-bitcoin/40">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-bitcoin/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-bitcoin">
          {event.dateLabel}
        </span>
        <StatusChip status={status} />
        {event.completed ? (
          <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-emerald-300">
            Completed
          </span>
        ) : null}
      </div>
      <h3 className="mt-2 text-lg font-semibold leading-snug">{event.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{event.detail}</p>
      {event.venue ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-bitcoin" aria-hidden="true" />
          {event.venue}
        </p>
      ) : null}
      <ArmTags arms={event.arms} />
    </article>
  );
}

function legacyCopy(text: string) {
  const element = document.createElement('textarea');
  element.value = text;
  element.setAttribute('readonly', '');
  element.style.position = 'fixed';
  element.style.opacity = '0';
  document.body.appendChild(element);
  element.select();
  document.execCommand('copy');
  document.body.removeChild(element);
}

export function RoadmapCalendar() {
  const [now, setNow] = useState<Date | null>(null);
  const [filter, setFilter] = useState<RoadmapFilter>('all');
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setNow(new Date());
    sync();
    window.addEventListener('focus', sync);
    return () => window.removeEventListener('focus', sync);
  }, []);

  useEffect(() => {
    if (!copiedKey) return;
    const timer = window.setTimeout(() => setCopiedKey(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copiedKey]);

  const statusFor = useMemo(
    () => (event: RoadmapEvent) => (now ? classifyRoadmapEvent(event, now) : 'upcoming'),
    [now]
  );

  const nextEvent = useMemo(() => (now ? getNextRoadmapEvent(now) : undefined), [now]);

  const pastEvents = useMemo(
    () => (now ? allRoadmapEvents.filter((event) => classifyRoadmapEvent(event, now) === 'past') : []),
    [now]
  );

  const presentEvents = useMemo(() => {
    if (!now) return [] as RoadmapEvent[];
    const live = allRoadmapEvents.filter((event) => classifyRoadmapEvent(event, now) === 'live');
    const items = [...live];
    if (nextEvent && !items.some((event) => event.id === nextEvent.id)) items.push(nextEvent);
    return items;
  }, [now, nextEvent]);

  const toggleMonth = (key: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const copyAddress = async (key: string) => {
    const address = siteConfig.lightningAddress;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(address);
      } else {
        legacyCopy(address);
      }
      setCopiedKey(key);
    } catch {
      legacyCopy(address);
      setCopiedKey(key);
    }
  };

  const showMilestones = filter === 'all' || filter === '2026';
  const showMonths = filter === 'all' || filter === '2027';
  const showFlat = filter === 'past' || filter === 'present';
  const flatEvents = filter === 'past' ? pastEvents : presentEvents;

  return (
    <section id="calendar" className="scroll-mt-24 border-y border-border/60 bg-card/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bitcoin">
            <CalendarDays className="h-4 w-4" aria-hidden="true" />
            03 Calendar — 2026/2027 roadmap
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Two-year roadmap</h2>
          <p className="mt-4 text-muted-foreground">
            The 2026 milestones and the full 2027 year plan in one place. Event status is worked out from the
            current date in your browser. Dates, sponsors, and partner placements are proposed until confirmed.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Calendar filters">
          {roadmapFilters.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={cn(
                'rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                filter === option.id
                  ? 'border-bitcoin bg-bitcoin text-background shadow-sm shadow-bitcoin/30'
                  : 'border-border bg-card text-muted-foreground hover:border-bitcoin/50 hover:text-foreground'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>

        {nextEvent && (filter === 'all' || filter === 'present' || filter === '2027') ? (
          <div className="mt-8 flex flex-col gap-4 rounded-xl border border-bitcoin/40 bg-bitcoin/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-bitcoin">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Next up
              </div>
              <p className="mt-2 text-xl font-semibold">{nextEvent.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {nextEvent.dateLabel} · {nextEvent.arms.join(' · ')}
              </p>
            </div>
            <SponsorButton id="next-up" copiedKey={copiedKey} onCopy={copyAddress} />
          </div>
        ) : null}

        {showFlat ? (
          <div className="mt-10">
            <h3 className="text-lg font-semibold">
              {filter === 'past' ? 'Past events' : 'Present and next up'}
            </h3>
            {flatEvents.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">
                {filter === 'past'
                  ? 'No past events are recorded in this window yet.'
                  : 'Nothing live or upcoming is recorded right now.'}
              </p>
            ) : (
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {flatEvents.map((event) => (
                  <FlatEventCard key={event.id} event={event} status={statusFor(event)} />
                ))}
              </div>
            )}
          </div>
        ) : null}

        {showMilestones ? (
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-3">
              <h3 className="text-lg font-semibold">2026 Milestones</h3>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {milestones2026.map((event) => (
                <FlatEventCard key={event.id} event={event} status={statusFor(event)} />
              ))}
            </div>
          </div>
        ) : null}

        {showMonths ? (
          <div className="mt-12">
            <div className="mb-4 flex items-center gap-3">
              <h3 className="text-lg font-semibold">2027 Year Plan</h3>
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </div>
            <p className="mb-5 max-w-2xl text-sm text-muted-foreground">
              Every month is a paper sheet: open one to read the full schedule, the connected 8-Arms tags, venue
              notes, and the Lightning support action.
            </p>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {months2027.map((month) => (
                <MonthCard
                  key={month.key}
                  month={month}
                  open={expanded.has(month.key)}
                  onToggle={toggleMonth}
                  statusFor={statusFor}
                  copiedKey={copiedKey}
                  onCopy={copyAddress}
                />
              ))}
            </div>
          </div>
        ) : null}

        <div className="sticky bottom-2 z-10 mt-10 overflow-hidden rounded-md border border-amber-300/40 bg-stone-900 px-4 py-2.5 text-center shadow-lg">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amber-200">
            NOTE: 54052 MONTHLY MEET UP @ THE MARKET THEATRE
          </p>
        </div>
      </div>
    </section>
  );
}
