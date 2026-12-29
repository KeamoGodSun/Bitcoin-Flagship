export interface DoccieEpisode {
  number: number;
  title: string;
  focus: string;
}

export const doccieTitle = 'The Flagship Doccie';

export const doccieSeason1: DoccieEpisode[] = [
  {
    number: 1,
    title: 'The Tour',
    focus: 'Mining heritage and circular economy tours.',
  },
  {
    number: 2,
    title: 'The Miner',
    focus: 'Solar surplus, Bitcoin mining, rehabilitation, and operations.',
  },
  {
    number: 3,
    title: 'The Kids',
    focus: 'AuB Labs.',
  },
  {
    number: 4,
    title: 'The Merchants',
    focus: 'Local Lightning payments and public visibility.',
  },
  {
    number: 5,
    title: 'The Builders',
    focus: 'B.A.S.E Systems.',
  },
  {
    number: 6,
    title: 'The Partners',
    focus: 'Avianto, Money Badger, Mining, Onramp, and Lightning Labs.',
  },
  {
    number: 7,
    title: 'The Roadtrip',
    focus: 'Cape Town to Mohlakeng.',
  },
];

export interface PodcastShow {
  name: string;
  audience: string;
  description: string;
}

export const podcastShows: PodcastShow[] = [
  {
    name: 'Bitcoin Flagship Podcast',
    audience: 'The broad Flagship community',
    description: 'The main show: adoption stories, events, and the work happening across the Flagship network.',
  },
  {
    name: 'AuB Labs Podcast',
    audience: 'Learners, teachers, and parents',
    description: 'Education-first conversations tied to the AuB Labs curriculum and classroom practice.',
  },
  {
    name: 'B.A.S.E Systems Podcast',
    audience: 'Builders and node operators',
    description: 'Technical conversations about B.A.S.E Systems, Umbrel, LNbits, and self-hosted infrastructure.',
  },
  {
    name: 'Mining + Rehab Podcast',
    audience: 'Miners, landowners, and energy partners',
    description: 'Mining operations, solar surplus, rehabilitation, and what happens to a site after extraction.',
  },
];

export interface ComDomain {
  label: string;
  domain: string;
  alternate?: string;
  role: string;
  status: 'live' | 'planned';
  href?: string;
}

export const comNetwork: ComDomain[] = [
  {
    label: 'Main hub',
    domain: 'bitcoinflagship.com',
    role: 'The front door for the whole community.',
    status: 'live',
    href: '/',
  },
  {
    label: 'B.A.S.E Systems',
    domain: 'basesystems.com',
    alternate: 'base.systems',
    role: 'The B.A.S.E Systems platform.',
    status: 'planned',
  },
  {
    label: 'Education',
    domain: 'aublabs.com',
    role: 'AuB Labs education.',
    status: 'planned',
  },
  {
    label: 'Mining',
    domain: 'flagshipmining.com',
    role: 'Mining operations and mining heritage.',
    status: 'planned',
  },
  {
    label: 'Tours',
    domain: 'flagshiptours.com',
    role: 'Mining heritage and circular economy tours.',
    status: 'planned',
  },
  {
    label: 'Media and sponsorship',
    domain: 'flagshipmedia.com',
    role: 'Media, documentary, podcasts, and sponsorship.',
    status: 'planned',
  },
  {
    label: 'Events and conferences',
    domain: 'flagshipexpo.com',
    role: 'Events, expos, and conferences.',
    status: 'planned',
  },
  {
    label: 'Merchant and community market',
    domain: 'flagshipmarket.com',
    role: 'The merchant and community market.',
    status: 'planned',
  },
];

export interface PartnerVisibility {
  partner: string;
  doccie: string;
  podcast: string;
  billboard: string;
  dotCom: string;
  tour: string;
  expo: string;
}

const proposed = 'Proposed placement';

export const partnerVisibility: PartnerVisibility[] = [
  {
    partner: 'Avianto',
    doccie: 'The Partners (proposed)',
    podcast: 'Bitcoin Flagship Podcast (proposed)',
    billboard: proposed,
    dotCom: 'flagshipmedia.com (planned)',
    tour: proposed,
    expo: proposed,
  },
  {
    partner: 'Money Badger',
    doccie: 'The Merchants (proposed)',
    podcast: 'Bitcoin Flagship Podcast (proposed)',
    billboard: proposed,
    dotCom: 'flagshipmarket.com (planned)',
    tour: proposed,
    expo: proposed,
  },
  {
    partner: 'Mining',
    doccie: 'The Miner (proposed)',
    podcast: 'Mining + Rehab Podcast (proposed)',
    billboard: proposed,
    dotCom: 'flagshipmining.com (planned)',
    tour: proposed,
    expo: proposed,
  },
  {
    partner: 'Onramp',
    doccie: 'The Partners (proposed)',
    podcast: 'B.A.S.E Systems Podcast (proposed)',
    billboard: proposed,
    dotCom: 'basesystems.com (planned)',
    tour: proposed,
    expo: proposed,
  },
  {
    partner: 'Lightning Labs',
    doccie: 'The Builders / The Partners (proposed)',
    podcast: 'B.A.S.E Systems Podcast (proposed)',
    billboard: proposed,
    dotCom: 'basesystems.com (planned)',
    tour: proposed,
    expo: proposed,
  },
  {
    partner: 'Flagship',
    doccie: 'All episodes (proposed)',
    podcast: 'All shows (proposed)',
    billboard: proposed,
    dotCom: 'bitcoinflagship.com and flagshipmedia.com (planned)',
    tour: proposed,
    expo: proposed,
  },
];
