import {
  Users,
  GraduationCap,
  Monitor,
  Sun,
  Store,
  Megaphone,
  type LucideIcon,
} from 'lucide-react';

export type EventCategory = 'meetups' | 'education' | 'murals' | 'campaigns';

export interface EventItem {
  id: string;
  title: string;
  /** ISO calendar date, YYYY-MM-DD. Drives the calendar, timeline, and .ics export. */
  date: string;
  /** Optional ISO end date for multi-day events. */
  endDate?: string;
  location: string;
  description: string;
  category: EventCategory;
  /** Program id from lib/programs.ts — decides which wallet receives the donation. */
  programId: string;
}

export interface EventCategoryMeta {
  id: EventCategory;
  label: string;
  icon: LucideIcon;
  description: string;
}

export function parseEventDate(event: EventItem | string): Date {
  const raw = typeof event === 'string' ? event : event.date;
  return new Date(raw);
}

export function eventDateKey(date: Date): string {
  return date.toLocaleDateString('en-CA');
}

export function sortEventsByDate(items: EventItem[]): EventItem[] {
  return [...items].sort(
    (a, b) => parseEventDate(a).getTime() - parseEventDate(b).getTime()
  );
}

export function eventsByDate(items: EventItem[]): Map<string, EventItem[]> {
  const map = new Map<string, EventItem[]>();
  for (const event of sortEventsByDate(items)) {
    const key = eventDateKey(parseEventDate(event));
    const bucket = map.get(key);
    if (bucket) bucket.push(event);
    else map.set(key, [event]);
  }
  return map;
}

/** Honest event state — no invented dates, venues, or attendance figures. */
export const EVENTS_EMPTY_STATE =
  '0 confirmed dates published yet — next West Rand Market Day and workshop dates will appear here once locked';

export const eventCategories: EventCategoryMeta[] = [
  {
    id: 'meetups',
    label: 'Market Day & Meetups',
    icon: Users,
    description:
      'West Rand Market Day and local community gatherings where sats are earned, spent, and redeemed in one place.',
  },
  {
    id: 'education',
    label: 'AuB Labs Education',
    icon: GraduationCap,
    description:
      'Hands-on training at AuB Labs Centre in coding, robotics, drones, electricity, solar mining, game theory, and financial literacy.',
  },
  {
    id: 'murals',
    label: 'Billboards & Public Screens',
    icon: Monitor,
    description:
      'West Rand high-visibility digital billboards and public screens for Bitcoin education, Market Day promotion, and local merchant awareness.',
  },
  {
    id: 'campaigns',
    label: 'Community Campaigns',
    icon: Megaphone,
    description:
      'Sound-money-aligned outreach across Randfontein, Mohlakeng, and the wider West Rand — no account needed, optional loyalty stamp ID.',
  },
];

/**
 * Intentionally empty until dates are locked.
 *
 * The schema stays intact for the calendar, timeline, and .ics export, but we
 * will not publish invented meetups, US venues, or speculative dates.
 */
export const events: EventItem[] = [];

/** The five locked v2.1 programme pillars for Randfontein, Mohlakeng, and the wider West Rand. */
export interface ProgrammePillar {
  id: string;
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
}

export const programmePillars: ProgrammePillar[] = [
  {
    id: 'base-system-100',
    icon: Store,
    eyebrow: 'EARN · Street & Market Commerce',
    title: 'B.A.S.E. System 100',
    description:
      'Neighborhood shops, spazas, food vendors, and market stalls accept Lightning payments via their own Blink or Lightning QR at the till, or ZAR settlement — no account needed, optional loyalty stamp ID.',
    detail:
      'Tier 0 vouchers in R10, R20, R50, R100, and R200 denominations, capped at R500 per batch and R500/day per participating shop, with R22–R100 qualifying spend. Au10 gives 10% off (capped at R10) on every 10th qualifying visit; Au100 unlocks a free basket up to the 99-visit integer average (capped at R100). Smartphone QR-first, with USSD Feature-Phone Access (In Pilot).',
  },
  {
    id: 'billboards-screens',
    icon: Monitor,
    eyebrow: 'AWARENESS · West Rand',
    title: 'Digital Billboards & Public Screens',
    description:
      'High-visibility digital billboards and public screens across Randfontein, Mohlakeng, and the wider West Rand.',
    detail:
      'Used for sound-money-aligned Bitcoin education, Market Day promotion, and local merchant and partner awareness — putting value circulation where people already move every day.',
  },
  {
    id: 'aub-labs',
    icon: GraduationCap,
    eyebrow: 'LEARN · AuB Labs Centre',
    title: 'AuB Labs Centre',
    description:
      'Hands-on fellowships and training in coding, robotics, drones, electricity, solar mining education, game theory, and financial literacy.',
    detail:
      'A grassroots youth tech and sound-money hub connecting learners to real work and earning opportunities across the West Rand.',
  },
  {
    id: 'sunsats-solar-mining',
    icon: Sun,
    eyebrow: 'ENERGY · Solar Mining Pilots',
    title: 'Sunsats Solar Mining',
    description:
      'Off-grid and curtailed solar-powered mining pilots at farms, lodges, resorts, and reserves.',
    detail:
      'Turning unused solar capacity into Bitcoin mining revenue and hands-on power education, with local hospitality and farm partners in the supply loop.',
  },
  {
    id: 'hospitality-tours-market-day',
    icon: Store,
    eyebrow: 'ENJOY · Hospitality & Culture',
    title: 'Hospitality, Tours & Market Day',
    description:
      'Lodges, resorts, and reserves connected through vouchers and event tickets for stays, tours, food, and experiences.',
    detail:
      'Linking local food, energy, and service suppliers into one circular economy, alongside the State Project Doccie currently in production.',
  },
];

export interface CommunityPost {
  id: string;
  author: string;
  handle: string;
  date: string;
  content: string;
  tags: string[];
  /**
   * No likes or sats fields on purpose. Counts are read from the database at
   * render time, so a number can never be baked into a fixture and then shown
   * to visitors as if people had done it.
   */
  /** Placeholder story kept for layout only. Real posts come from the database. */
  sample?: boolean;
}

/**
 * Intentionally empty until real community posts land.
 *
 * No invented handles, stories, or engagement numbers — the wall reads from
 * the community database and stays honest while it is empty.
 */
export const communityPosts: CommunityPost[] = [];

export interface Merchant {
  id: string;
  name: string;
  category: string;
  area: string;
  /** What they accept, e.g. "Lightning + on-chain". */
  payment: string;
  /** Lightning address or payment link, when published. */
  lightning?: string;
  website?: string;
  /** One line on what they actually sell. */
  note: string;
  /**
   * How we know this entry is real.
   *
   * 'verified' means someone on the team has confirmed the business trades
   * sats. 'claimed' means the owner listed themselves and we have not checked
   * yet. Nothing goes in here unlabelled, because a directory that mixes
   * invented shops in with real ones is worse than an empty one.
   */
  standing: 'verified' | 'claimed';
}

/**
 * Intentionally empty until real entries land.
 *
 * These used to hold three placeholder businesses with made-up Lightning
 * addresses. They read as real shops, which is exactly the problem: a visitor
 * would have copied `coffee@bitcoinflagship.com` and sent money into a void.
 * Add entries here only for businesses that actually exist, and set `standing`
 * to match how far we have verified them.
 */
export const merchants: Merchant[] = [
  {
    id: 'ps-takeaways',
    name: 'PS Takeaways',
    category: 'Food & drink',
    area: 'Mohlakeng',
    payment: 'Lightning',
    lightning: '',
    website: '/ps-takeaways',
    note: 'Order via WhatsApp. Pay via B.A.S.E. and get 250MB FREE Wi-Fi.',
    standing: 'verified',
  },
];

/**
 * Sample rows used only to review the directory's layout.
 *
 * These are not businesses. They are never merged into `merchants`, and the
 * store only renders them when the URL carries `?sample=1`, where every card is
 * badged SAMPLE and the page says so above the grid. That keeps the design
 * review possible without ever putting a made-up shop in front of a visitor.
 */
export const sampleMerchants: Merchant[] = [
  {
    id: 's1',
    name: 'Sample name here',
    category: 'Food & drink',
    area: 'Mohlakeng',
    payment: 'Lightning',
    lightning: 'name@domain.example',
    note: 'One line on what they actually sell, in the same voice a shopkeeper would use.',
    standing: 'verified',
  },
  {
    id: 's2',
    name: 'Another sample business',
    category: 'Art & printing',
    area: 'Randfontein',
    payment: 'On-chain',
    website: 'https://example.com',
    note: 'Shows the on-chain variant with a website link and no Lightning address.',
    standing: 'verified',
  },
  {
    id: 's3',
    name: 'Longer business name to test truncation',
    category: 'Services',
    area: 'West Rand',
    payment: 'Lightning + on-chain',
    lightning: 'a-much-longer-name@domain.example',
    note: 'Used to check that long names, long addresses and the two payment badges all hold their line.',
    standing: 'claimed',
  },
  {
    id: 's4',
    name: 'Sample food spot',
    category: 'Food & drink',
    area: 'Mohlakeng',
    payment: 'Lightning',
    note: 'No Lightning address and no website, so the card renders without the address row.',
    standing: 'claimed',
  },
  {
    id: 's5',
    name: 'Sample hardware shop',
    category: 'Hardware',
    area: 'Randfontein',
    payment: 'On-chain',
    website: 'https://example.org',
    note: 'Second category row, used to confirm the category filter has more than one group to switch between.',
    standing: 'verified',
  },
  {
    id: 's6',
    name: 'Sample education provider',
    category: 'Education',
    area: 'West Rand',
    payment: 'Lightning',
    lightning: 'teach@domain.example',
    note: 'Online-only entry, to check an area value that is not a physical suburb.',
    standing: 'claimed',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  content: string[];
}

/**
 * Locked v2.1 programme notes — not event recaps or fabricated updates.
 * No dates, attendance figures, or payment volumes are invented.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: 'base-system-100-street-commerce',
    title: 'B.A.S.E. System 100: Street & Market Commerce',
    excerpt:
      'Lightning till payments, Tier 0 vouchers, and merchant-funded Au10/Au100 loyalty across Randfontein, Mohlakeng, and the West Rand.',
    date: 'Programme v2.1',
    author: 'Bitcoin Flagship',
    category: 'EARN',
    content: [
      'B.A.S.E. System 100 connects neighborhood shops, spazas, food vendors, and market stalls into a sound-money-aligned circular economy. Merchants accept Lightning payments via their own Blink or Lightning QR at the till, or ZAR settlement — no account needed, optional loyalty stamp ID.',
      'Tier 0 vouchers come in R10, R20, R50, R100, and R200 denominations, capped at R500 per batch and R500/day per participating shop, with R22 to R100 qualifying spend. Vouchers are redeemed locally so value keeps circulating in the community.',
      'Au10 and Au100 loyalty are merchant-funded: every 10th qualifying visit unlocks 10% off (capped at R10), and every 100th visit unlocks a free basket up to the 99-visit integer average (capped at R100). Access is smartphone QR-first, with USSD Feature-Phone Access (In Pilot).',
    ],
  },
  {
    slug: 'digital-billboards-public-screens',
    title: 'Digital Billboards & Public Screens',
    excerpt:
      'High-visibility West Rand screens for Bitcoin education, Market Day promotion, and local merchant awareness.',
    date: 'Programme v2.1',
    author: 'Bitcoin Flagship',
    category: 'Awareness',
    content: [
      'Digital billboards and public screens give the West Rand programme a visible presence in Randfontein, Mohlakeng, and surrounding communities.',
      'Screens carry sound-money-aligned Bitcoin education, upcoming Market Day promotion once dates are locked, and awareness for participating local merchants and partners.',
      'No screen campaign claims a live Lightning backend or publishes an unverified payment address; every payment path is documented in the programme rules.',
    ],
  },
  {
    slug: 'aub-labs-centre-learning',
    title: 'AuB Labs Centre: Skills to Income',
    excerpt:
      'Hands-on fellowships and training in coding, robotics, drones, electricity, solar mining, game theory, and financial literacy.',
    date: 'Programme v2.1',
    author: 'Bitcoin Flagship',
    category: 'LEARN',
    content: [
      'AuB Labs Centre is the learning pillar of Bitcoin Flagship: practical fellowships and workshops that move learners from skills to income.',
      'The curriculum covers coding, robotics, drones, electricity, solar mining education, game theory, and financial literacy, with earning opportunities and receipt-auditing roles aligned to B.A.S.E. System 100.',
      'Learning is tied to real local activity in the West Rand rather than speculative promises.',
    ],
  },
  {
    slug: 'sunsats-solar-mining-pilots',
    title: 'Sunsats Solar Mining: Power into Income',
    excerpt:
      'Off-grid and curtailed solar-powered mining pilots at farms, lodges, resorts, and reserves.',
    date: 'Programme v2.1',
    author: 'Bitcoin Flagship',
    category: 'Energy',
    content: [
      'Sunsats evaluates and pilots solar-powered Bitcoin mining at farms, lodges, resorts, and reserves across the wider West Rand.',
      'Off-grid and curtailed solar capacity is turned into mining revenue and hands-on power education, connecting energy hosts with the local circular economy.',
      'Pilots are assessed on real site readiness and verified capacity, not on projected returns.',
    ],
  },
  {
    slug: 'hospitality-tours-market-day-doccie',
    title: 'Hospitality, Tours & Market Day',
    excerpt:
      'Vouchers and event tickets linking lodges, resorts, and reserves with local food, energy, and service suppliers — plus the State Project Doccie.',
    date: 'Programme v2.1',
    author: 'Bitcoin Flagship',
    category: 'ENJOY',
    content: [
      'The hospitality pillar connects lodges, resorts, and reserves through vouchers and event tickets for stays, tours, food, and experiences.',
      'Those loops link local food, energy, and service suppliers into the same West Rand supply circuit that B.A.S.E. System 100 merchants use.',
      'Market Day is being planned as a recurring local event where sats are earned, spent, and redeemed in one place, and the State Project Doccie is currently in production.',
    ],
  },
];
