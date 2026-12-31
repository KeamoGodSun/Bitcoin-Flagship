export type RoadmapFilter = 'all' | 'past' | 'present' | '2026' | '2027';

export type RoadmapStatus = 'past' | 'live' | 'upcoming';

export type ArmTag =
  | 'Community'
  | 'Education'
  | 'Builders'
  | 'Mining'
  | 'Tours'
  | 'Media'
  | 'Events'
  | 'Market';

export interface RoadmapEvent {
  id: string;
  title: string;
  /** ISO date. Undated month items use the first of the month so they still sort. */
  date: string;
  /** Human label exactly as it should be read out. */
  dateLabel: string;
  detail: string;
  arms: ArmTag[];
  venue?: string;
  /** Set for items the team has already reported as done. */
  completed?: boolean;
}

export interface RoadmapMonth {
  key: string;
  name: string;
  accent: string;
  tint: string;
  events: RoadmapEvent[];
}

export const roadmapFilters: { id: RoadmapFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'past', label: 'Past' },
  { id: 'present', label: 'Present / Next Up' },
  { id: '2026', label: '2026 Milestones' },
  { id: '2027', label: '2027 Year Plan' },
];

export const milestones2026: RoadmapEvent[] = [
  {
    id: 'jhb-lightning-dev-bootcamp-2026',
    title: 'Johannesburg Lightning Developer Bootcamp',
    date: '2026-02-01',
    dateLabel: 'February 2026',
    detail: 'Developer-focused Lightning bootcamp in Johannesburg, completed earlier this year.',
    arms: ['Education', 'Builders'],
    venue: 'Johannesburg',
    completed: true,
  },
  {
    id: 'hrf-grant-submission-2026',
    title: 'HRF Bitcoin Development Fund Grant Submission — Solar & AuB Labs Center',
    date: '2026-10-01',
    dateLabel: 'October 2026',
    detail:
      'Submission for the Human Rights Foundation Bitcoin Development Fund covering solar infrastructure and the AuB Labs center.',
    arms: ['Education', 'Builders', 'Community'],
  },
  {
    id: 'my-first-bitcoin-assembly-39-2026',
    title: 'My First Bitcoin Education Network General Assembly #39',
    date: '2026-12-10',
    dateLabel: 'December 10, 2026',
    detail: 'My First Bitcoin education network assembly, proposed as a milestone on the 2026 roadmap.',
    arms: ['Education', 'Community'],
  },
];

export const months2027: RoadmapMonth[] = [
  {
    key: 'january',
    name: 'January',
    accent: '#8a5a12',
    tint: '#f3e3c3',
    events: [
      {
        id: 'jan-monthly-meet-up',
        title: 'Monthly Meet Up',
        date: '2027-01-26',
        dateLabel: 'Jan 26',
        detail: 'Monthly community meet up at The Market Theatre.',
        arms: ['Community', 'Events'],
        venue: 'The Market Theatre, Johannesburg',
      },
      {
        id: 'jan-aub-labs-kick-off',
        title: 'AuB Labs Kick-Off',
        date: '2027-01-15',
        dateLabel: 'Date TBC',
        detail: 'Kick-off for the AuB Labs education track.',
        arms: ['Education'],
      },
      {
        id: 'jan-base-umbrel-lnbits',
        title: 'B.A.S.E: Umbrel + LNbits',
        date: '2027-01-18',
        dateLabel: 'Date TBC',
        detail: 'Hands-on session on running Umbrel and LNbits as part of the B.A.S.E Systems platform.',
        arms: ['Builders'],
      },
      {
        id: 'jan-fundraising-roadtrip',
        title: 'Start Fundraising: Cape Town Roadtrip',
        date: '2027-01-20',
        dateLabel: 'Date TBC',
        detail: 'Fundraising opens for the Cape Town roadtrip. Amounts are not fixed here.',
        arms: ['Tours', 'Media'],
      },
      {
        id: 'jan-feb-speaker-deadline',
        title: 'Note: Feb 1 Speaker Deadline',
        date: '2027-01-31',
        dateLabel: 'Jan 31',
        detail: 'Editorial note: speaker confirmation closes on February 1.',
        arms: ['Events', 'Media'],
      },
    ],
  },
  {
    key: 'february',
    name: 'February',
    accent: '#1f5f5b',
    tint: '#d7e8e5',
    events: [
      {
        id: 'feb-roadtrip-sendoff',
        title: 'Roadtrip Send-Off Meetup',
        date: '2027-02-06',
        dateLabel: 'Feb 6',
        detail: 'Send-off meetup before the Cape Town roadtrip.',
        arms: ['Community', 'Tours'],
      },
      {
        id: 'feb-lightning-dev-bootcamp',
        title: 'Lightning Dev Bootcamp',
        date: '2027-02-09',
        dateLabel: 'Feb 9–12',
        detail: 'Multi-day Lightning developer bootcamp.',
        arms: ['Education', 'Builders'],
      },
      {
        id: 'feb-fundraising-ends',
        title: 'Fundraising Drive Ends',
        date: '2027-02-20',
        dateLabel: 'Feb 20',
        detail: 'Cape Town roadtrip fundraising drive closes.',
        arms: ['Tours', 'Media'],
      },
      {
        id: 'feb-depart-cape-town',
        title: 'Depart for Cape Town',
        date: '2027-02-25',
        dateLabel: 'Feb 25',
        detail: 'Roadtrip departs for Cape Town.',
        arms: ['Tours'],
      },
      {
        id: 'feb-adopting-bitcoin-cpt',
        title: 'Adopting Bitcoin Cape Town',
        date: '2027-02-26',
        dateLabel: 'Feb 26–27',
        detail: 'Adopting Bitcoin Cape Town conference. Proposed partner placements to be confirmed.',
        arms: ['Events', 'Tours', 'Media'],
        venue: 'Cape Town (venue TBC)',
      },
      {
        id: 'feb-return-garden-route',
        title: 'Return / Garden Route',
        date: '2027-02-28',
        dateLabel: 'Feb 28',
        detail: 'Return leg via the Garden Route.',
        arms: ['Tours'],
      },
    ],
  },
  {
    key: 'march',
    name: 'March',
    accent: '#5b5f24',
    tint: '#e4e6cd',
    events: [
      {
        id: 'mar-monthly-meet-up',
        title: 'Monthly Meet Up (Cape Town Report-Back)',
        date: '2027-03-27',
        dateLabel: 'Mar 27',
        detail: 'Monthly meet up with a report-back from the Cape Town roadtrip.',
        arms: ['Community', 'Tours', 'Media'],
        venue: 'The Market Theatre, Johannesburg',
      },
      {
        id: 'mar-esdiac-launch',
        title: 'ESDIAC Launch — USSD eSIM Top-Up',
        date: '2027-03-12',
        dateLabel: 'Date TBC',
        detail: 'Launch of the ESDIAC USSD eSIM top-up workstream.',
        arms: ['Builders'],
      },
      {
        id: 'mar-aub-labs-coding',
        title: 'AuB Labs Coding Module',
        date: '2027-03-18',
        dateLabel: 'Date TBC',
        detail: 'Coding module in the AuB Labs education track.',
        arms: ['Education'],
      },
      {
        id: 'mar-base-v5',
        title: 'B.A.S.E V5 Update',
        date: '2027-03-22',
        dateLabel: 'Date TBC',
        detail: 'Release update for the B.A.S.E Systems platform.',
        arms: ['Builders'],
      },
    ],
  },
  {
    key: 'april',
    name: 'April',
    accent: '#6b2f4d',
    tint: '#ecd9e2',
    events: [
      {
        id: 'apr-carltonville-taxi',
        title: 'Meet Up with Carltonville Taxi Association',
        date: '2027-04-10',
        dateLabel: 'Apr 10',
        detail: 'Meet up with the Carltonville Taxi Association.',
        arms: ['Community', 'Market'],
      },
      {
        id: 'apr-my-first-bitcoin-kickoff',
        title: 'My First Bitcoin Kick-Off',
        date: '2027-04-20',
        dateLabel: 'Date TBC',
        detail: 'Kick-off for the My First Bitcoin programme.',
        arms: ['Education'],
      },
    ],
  },
  {
    key: 'may',
    name: 'May',
    accent: '#6d4a63',
    tint: '#eadfe6',
    events: [
      {
        id: 'may-my-first-bitcoin-continuation',
        title: 'My First Bitcoin Continuation',
        date: '2027-05-10',
        dateLabel: 'Date TBC',
        detail: 'Continuation of the My First Bitcoin programme.',
        arms: ['Education'],
      },
      {
        id: 'may-pizza-movie-night',
        title: 'Pizza Day + Movie Night',
        date: '2027-05-22',
        dateLabel: 'May 22',
        detail: 'Community pizza day and movie night.',
        arms: ['Events', 'Media'],
      },
    ],
  },
  {
    key: 'june',
    name: 'June',
    accent: '#3f4c5a',
    tint: '#dde3e9',
    events: [
      {
        id: 'jun-youth-day-btc-meet-up',
        title: 'BTC Meet Up (Youth Day)',
        date: '2027-06-16',
        dateLabel: 'Jun 16',
        detail: 'BTC meet up aligned with Youth Day.',
        arms: ['Community', 'Events'],
      },
      {
        id: 'jun-regional-btc-conference',
        title: 'Regional BTC Conference (East Africa — TBD)',
        date: '2027-06-25',
        dateLabel: 'Date TBC',
        detail: 'Regional Bitcoin conference in East Africa. City and dates to be confirmed.',
        arms: ['Events', 'Media'],
      },
    ],
  },
  {
    key: 'july',
    name: 'July',
    accent: '#1e3a5f',
    tint: '#d8e1ec',
    events: [
      {
        id: 'jul-trezor-sessions',
        title: 'Trezor Sessions',
        date: '2027-07-04',
        dateLabel: 'Jul 4, 11, 18',
        detail: 'Three consecutive Trezor wallet sessions.',
        arms: ['Education'],
      },
      {
        id: 'jul-lightning-dev-bootcamp',
        title: 'Lightning Dev Bootcamp',
        date: '2027-07-20',
        dateLabel: 'Jul 20–24',
        detail: 'Second Lightning developer bootcamp of the year.',
        arms: ['Education', 'Builders'],
      },
      {
        id: 'jul-township-mining-indaba',
        title: 'Township Mining Indaba',
        date: '2027-07-25',
        dateLabel: 'Jul 25',
        detail: 'Township mining indaba focused on local mining and rehabilitation.',
        arms: ['Mining', 'Community'],
      },
    ],
  },
  {
    key: 'august',
    name: 'August',
    accent: '#7a1f2b',
    tint: '#f0d7da',
    events: [
      {
        id: 'aug-womens-month-campaign',
        title: 'Beginning of Women’s Month Campaign',
        date: '2027-08-01',
        dateLabel: 'Aug 1',
        detail: 'Start of the Women’s Month campaign.',
        arms: ['Media', 'Community'],
      },
      {
        id: 'aug-womens-empowerment-conf',
        title: 'Women’s Empowerment Conference',
        date: '2027-08-29',
        dateLabel: 'Aug 29',
        detail: 'Women’s empowerment conference.',
        arms: ['Events', 'Community'],
      },
    ],
  },
  {
    key: 'september',
    name: 'September',
    accent: '#8a3d20',
    tint: '#f0dccf',
    events: [
      {
        id: 'sep-cold-wallet-workshop',
        title: 'Cold Wallet Workshop',
        date: '2027-09-18',
        dateLabel: 'Sep 18',
        detail: 'Hands-on cold storage workshop.',
        arms: ['Education'],
      },
      {
        id: 'sep-hot-wallet-workshop-tour',
        title: 'Hot Wallet Workshop + Tour',
        date: '2027-09-19',
        dateLabel: 'Sep 19',
        detail: 'Hot wallet workshop combined with a community tour.',
        arms: ['Education', 'Tours'],
      },
      {
        id: 'sep-staff-bootcamp',
        title: 'Staff Bootcamp / Team Building',
        date: '2027-09-28',
        dateLabel: 'Sep 28',
        detail: 'Internal staff bootcamp and team building.',
        arms: ['Community', 'Education'],
      },
    ],
  },
  {
    key: 'october',
    name: 'October',
    accent: '#8a4512',
    tint: '#f3e0cf',
    events: [
      {
        id: 'oct-monthly-meet-up',
        title: 'Monthly Meet Up',
        date: '2027-10-26',
        dateLabel: 'Oct 26',
        detail: 'Monthly community meet up at The Market Theatre.',
        arms: ['Community', 'Events'],
        venue: 'The Market Theatre, Johannesburg',
      },
      {
        id: 'oct-hands-on-btc-bootcamp',
        title: 'Hands-On BTC Bootcamp',
        date: '2027-10-15',
        dateLabel: 'Date TBC',
        detail: 'Practical Bitcoin bootcamp.',
        arms: ['Education'],
      },
    ],
  },
  {
    key: 'november',
    name: 'November',
    accent: '#5c5044',
    tint: '#e7e0d7',
    events: [
      {
        id: 'nov-monthly-meet-up',
        title: 'Monthly Meet Up',
        date: '2027-11-27',
        dateLabel: 'Nov 27',
        detail: 'Monthly community meet up at The Market Theatre.',
        arms: ['Community', 'Events'],
        venue: 'The Market Theatre, Johannesburg',
      },
      {
        id: 'nov-depart-abc-2027',
        title: 'Depart for ABC 2027 Conference (TBD)',
        date: '2027-11-28',
        dateLabel: 'Date TBC',
        detail: 'Travel to the ABC 2027 conference. Destination to be confirmed.',
        arms: ['Tours', 'Events', 'Media'],
      },
    ],
  },
  {
    key: 'december',
    name: 'December',
    accent: '#234a2f',
    tint: '#d8e5db',
    events: [
      {
        id: 'dec-abc-2027',
        title: 'ABC 2027 Conference (dates and city TBD)',
        date: '2027-12-01',
        dateLabel: 'Dates TBC',
        detail: 'ABC 2027 conference. Dates and city to be confirmed.',
        arms: ['Events', 'Media'],
      },
      {
        id: 'dec-btc-conference-jhb',
        title: 'BTC Conference (Johannesburg)',
        date: '2027-12-15',
        dateLabel: 'Date TBC',
        detail: 'Bitcoin conference in Johannesburg.',
        arms: ['Events', 'Community'],
        venue: 'Johannesburg (venue TBC)',
      },
    ],
  },
];

export const allRoadmapEvents: RoadmapEvent[] = [...milestones2026, ...months2027.flatMap((month) => month.events)];

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function classifyRoadmapEvent(event: RoadmapEvent, now: Date): RoadmapStatus {
  const date = new Date(event.date);
  if (Number.isNaN(date.getTime())) return 'upcoming';

  if (event.completed) return 'past';

  const sameMonth = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  if (sameMonth) return 'live';

  return startOfDay(date) < startOfDay(now) ? 'past' : 'upcoming';
}

export function getNextRoadmapEvent(now: Date): RoadmapEvent | undefined {
  return [...allRoadmapEvents]
    .filter((event) => classifyRoadmapEvent(event, now) !== 'past')
    .filter((event) => !event.completed && !/TBC|TBD/i.test(event.dateLabel))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];
}
