import Link from 'next/link';
import { ArrowRight, Shield } from 'lucide-react';
import { blogPosts, programmePillars, EVENTS_EMPTY_STATE } from '@/lib/data';
import { DonateSection } from '@/components/donate-section';
/* Event sections removed from home per request; keep full schedule on /events. */
import { DoccieTeaser } from '@/components/doccie-teaser';
import { MediaMarketing } from '@/components/media-marketing';
import { CommunityFeed } from '@/components/community-feed';
import { EditorialHero } from '@/components/editorial-hero';

export default function Home() {
  const featuredPosts = blogPosts.slice(0, 3);

  return (
    <div>
      <EditorialHero />

      {/* Event archive */}
      <DoccieTeaser />

      {/* Media + Marketing arm */}
      <MediaMarketing />

      {/* Core Services / Itinerary Pillars — locked v2.1 West Rand programme */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bitcoin">
            Randfontein · Mohlakeng · West Rand, South Africa
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Core Services &amp; Itinerary
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Bitcoin Flagship is a sound-money-aligned circular economy built across Randfontein, Mohlakeng, and the wider West Rand.
          </p>
          <p className="mt-4 text-lg text-muted-foreground">
            Learn skills. Earn sats. Spend them locally. Keep value circulating — no account needed, optional loyalty stamp ID.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programmePillars.map((pillar) => (
            <div
              key={pillar.id}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-bitcoin/50 hover:shadow-lg hover:shadow-bitcoin/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-bitcoin/10 text-bitcoin transition-colors group-hover:bg-bitcoin group-hover:text-background">
                <pillar.icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-bitcoin">
                {pillar.eyebrow}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{pillar.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{pillar.description}</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground/80">{pillar.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-muted-foreground">
          Smartphone QR-first, with <span className="font-medium text-foreground">USSD Feature-Phone Access (In Pilot)</span>.
        </p>
      </section>

      {/* Community feed: real posts off the wall, never a mock social timeline */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <CommunityFeed />
        </div>
      </section>

      {/* Programme notes — locked v2.1 scope, no invented event recaps */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Programme Notes</h2>
              <p className="mt-2 text-muted-foreground">
                Verified v2.1 scope across Randfontein, Mohlakeng, and the wider West Rand.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{EVENTS_EMPTY_STATE}</p>
            </div>
            <Link
              href="/blog"
              className="hidden items-center gap-2 text-sm font-semibold text-bitcoin hover:text-bitcoin-light sm:inline-flex"
            >
              All programme notes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-border bg-background p-6 transition-all hover:border-bitcoin/50"
              >
                <div className="text-xs font-medium text-bitcoin">{post.category}</div>
                <h3 className="mt-3 text-lg font-semibold group-hover:text-bitcoin transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Donate */}
      <DonateSection />

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-bitcoin/30 bg-gradient-to-br from-bitcoin/10 via-card to-card p-10 text-center sm:p-16">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-bitcoin/10 blur-[80px]" />
          <div className="relative">
            <Shield className="mx-auto h-12 w-12 text-bitcoin" />
            <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
              Build the West Rand circular economy with us
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Onboard your shop, stall, transport business, or hospitality venue into a sound-money-aligned network — no account needed, optional loyalty stamp ID.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-bitcoin px-8 py-3 text-base font-semibold text-background shadow-lg shadow-bitcoin/30 transition-all hover:bg-bitcoin-light"
            >
              Get in touch
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
