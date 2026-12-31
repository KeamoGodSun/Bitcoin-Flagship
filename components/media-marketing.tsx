import Link from 'next/link';
import { ArrowUpRight, Clapperboard, Globe, Handshake, Info, Mic, Radio } from 'lucide-react';
import {
  comNetwork,
  doccieSeason1,
  doccieTitle,
  partnerVisibility,
  podcastShows,
  type ComDomain,
} from '@/lib/media';
import { cn } from '@/lib/utils';

function ProposedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-dashed border-bitcoin/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-bitcoin/80">
      Proposed
    </span>
  );
}

function ComCard({ domain }: { domain: ComDomain }) {
  const planned = domain.status === 'planned';

  const body = (
    <>
      <div className="flex items-start justify-between gap-2">
        <Globe className="h-4 w-4 shrink-0 text-bitcoin" aria-hidden="true" />
        <span
          className={cn(
            'rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]',
            planned
              ? 'border-dashed border-border text-muted-foreground'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
          )}
        >
          {planned ? 'Planned' : 'Live'}
        </span>
      </div>
      <h3 className="mt-3 font-semibold leading-snug">{domain.label}</h3>
      <p className="mt-1 break-words font-mono text-xs text-bitcoin/90">
        {domain.domain}
        {domain.alternate ? <span className="text-muted-foreground"> / {domain.alternate}</span> : null}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{domain.role}</p>
    </>
  );

  if (!planned && domain.href) {
    return (
      <Link
        href={domain.href}
        className="group flex flex-col rounded-xl border border-border bg-card p-4 transition-colors hover:border-bitcoin/50"
      >
        {body}
        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-bitcoin">
          Visit <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </Link>
    );
  }

  return <div className="flex flex-col rounded-xl border border-dashed border-border bg-card/40 p-4">{body}</div>;
}

export function MediaMarketing() {
  return (
    <section id="media" className="scroll-mt-24 border-y border-border/60 bg-background">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bitcoin">
            <Radio className="h-4 w-4" aria-hidden="true" />
            The 8 Arms — Media + Marketing
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            One arm, <span className="text-gradient-bitcoin">many signals</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Media and marketing is one of the eight Flagship arms. It carries the documentary series, separate
            podcasts, the .Com network, and the partner visibility map. All of it can feed the same clips into
            billboards, exhibitions, and partner sites.
          </p>
        </div>

        <div className="mt-6 flex items-start gap-2 rounded-lg border border-bitcoin/25 bg-bitcoin/5 px-4 py-3 text-xs text-muted-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-bitcoin" aria-hidden="true" />
          <p>
            Episodes, domains, dates, sponsors, and partner placements are proposed until confirmed. Nothing below is
            presented as an existing contractual commitment.
          </p>
        </div>

        {/* Documentary */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center gap-3">
            <Clapperboard className="h-5 w-5 text-bitcoin" aria-hidden="true" />
            <h3 className="text-2xl font-bold tracking-tight">{doccieTitle}</h3>
            <ProposedBadge />
          </div>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
            Season 1, seven episodes. The series follows the tour, the miner, the kids, the merchants, the builders,
            the partners, and the roadtrip.
          </p>

          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {doccieSeason1.map((episode) => (
              <li key={episode.number} className="flex gap-4 rounded-xl border border-border bg-card p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bitcoin/40 bg-bitcoin/10 font-mono text-sm font-bold text-bitcoin">
                  {String(episode.number).padStart(2, '0')}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-semibold">{episode.title}</h4>
                    <ProposedBadge />
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{episode.focus}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Podcasts */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center gap-3">
            <Mic className="h-5 w-5 text-bitcoin" aria-hidden="true" />
            <h3 className="text-2xl font-bold tracking-tight">Podcasts</h3>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            These are separate shows with distinct audiences, not one feed cut into pieces. Clips from any show can
            feed billboards, exhibitions, and partner sites, which keeps the production budget working across every
            arm.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {podcastShows.map((show) => (
              <div key={show.name} className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold">{show.name}</h4>
                  <Mic className="h-4 w-4 shrink-0 text-bitcoin" aria-hidden="true" />
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-bitcoin/80">
                  For {show.audience}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{show.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* .Com network */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center gap-3">
            <Globe className="h-5 w-5 text-bitcoin" aria-hidden="true" />
            <h3 className="text-2xl font-bold tracking-tight">.Com Network</h3>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            The network behind the eight arms. Only bitcoinflagship.com is linked here; every other domain is marked
            planned until it resolves and the content is ready.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {comNetwork.map((domain) => (
              <ComCard key={domain.domain} domain={domain} />
            ))}
          </div>
        </div>

        {/* Partner map */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center gap-3">
            <Handshake className="h-5 w-5 text-bitcoin" aria-hidden="true" />
            <h3 className="text-2xl font-bold tracking-tight">Partner Visibility Map</h3>
          </div>
          <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
            Where each partner could appear across the media arm. Every row uses proposed placement language so the
            map stays a planning tool, not a promise.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[52rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Proposed partner visibility across documentary episodes, podcasts, signage, .Com properties, tours, and
                expos.
              </caption>
              <thead>
                <tr className="border-b border-border bg-card text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                  <th scope="col" className="px-4 py-3 font-semibold">Partner</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Doccie episode</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Podcast</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Billboard / signage</th>
                  <th scope="col" className="px-4 py-3 font-semibold">.Com property</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Tour</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Expo / conference</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {partnerVisibility.map((row) => (
                  <tr key={row.partner} className="align-top transition-colors hover:bg-card/60">
                    <th scope="row" className="whitespace-nowrap px-4 py-3 font-semibold text-foreground">
                      {row.partner}
                    </th>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.doccie}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.podcast}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.billboard}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.dotCom}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.tour}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">{row.expo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Proposed placement only. No fundraising amount, sponsorship guarantee, or exclusivity is implied.
          </p>
        </div>
      </div>
    </section>
  );
}
