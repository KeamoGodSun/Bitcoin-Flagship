import { Wallet as WalletIcon, GraduationCap, Calendar, Megaphone, Film, type LucideIcon } from 'lucide-react';
import { programsForGroup, type WalletGroupId, type WalletProgram } from '@/lib/programs';

export type { WalletGroupId, WalletProgram };

export interface WalletGroup {
  id: WalletGroupId;
  name: string;
  shortName: string;
  description: string;
  memo: string;
  defaultAmount: number;
  icon: LucideIcon;
  /**
   * False when we have no published address for this wallet. The UI must not
   * render a copy button or a lightning: link in that state, because an
   * address nobody controls looks exactly like one that does.
   */
  configured: boolean;
  programs: WalletProgram[];
}

/**
 * Resolves a wallet's explicitly published address, or '' when we do not have one.
 *
 * No address is inferred from the domain or from site defaults. An address is
 * only published when set through an explicit env variable or the per-wallet
 * override, so every unverified funding bucket shows "Address not published yet"
 * instead of an address nobody has confirmed we can receive on.
 */
export function walletAddress(walletId: WalletGroupId): string {
  const overrides = parseAddressOverrides();
  const override = overrides[walletId];
  if (override) return String(override).trim();

  if (walletId === 'flagship') return (process.env.NEXT_PUBLIC_LIGHTNING_ADDRESS || '').trim();
  if (walletId === 'documentary') return (process.env.NEXT_PUBLIC_DOCUMENTARY_LIGHTNING_ADDRESS || '').trim();

  return '';
}

export function isWalletConfigured(walletId: WalletGroupId): boolean {
  return walletAddress(walletId).trim().length > 0;
}

function parseAddressOverrides(): Record<string, string> {
  try {
    const raw = process.env.NEXT_PUBLIC_WALLET_ADDRESSES;
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

const walletGroupBase: Omit<WalletGroup, 'programs' | 'configured'>[] = [
  {
    id: 'flagship',
    name: '₿itcoin Flagship',
    shortName: 'Flagship',
    description: 'Support the sound-money-aligned circular economy across Randfontein, Mohlakeng, and the wider West Rand.',
    memo: 'Bitcoin Flagship tip',
    defaultAmount: 2100,
    icon: WalletIcon,
  },
  {
    id: 'education',
    name: 'Education Wallet',
    shortName: 'Education',
    description: 'Fund AuB Labs Centre training in coding, robotics, drones, electricity, solar mining, game theory, and financial literacy.',
    memo: 'Bitcoin Flagship — Education',
    defaultAmount: 5000,
    icon: GraduationCap,
  },
  {
    id: 'events',
    name: 'Events & Conferences Wallet',
    shortName: 'Events',
    description: 'Fund West Rand Market Day, workshops, and community gatherings once dates are locked.',
    memo: 'Bitcoin Flagship — Events',
    defaultAmount: 5000,
    icon: Calendar,
  },
  {
    id: 'activation',
    name: 'Activation & Awareness Wallet',
    shortName: 'Awareness',
    description: 'Fund B.A.S.E. System 100 merchant onboarding and West Rand digital billboards and public screens.',
    memo: 'Bitcoin Flagship — Activation & Awareness',
    defaultAmount: 5000,
    icon: Megaphone,
  },
  {
    id: 'documentary',
    name: 'Documentary Wallet',
    shortName: 'Doccie',
    description: 'Fund production of the State Project Doccie — camera and sound gear, travel, and post-production.',
    memo: 'Bitcoin Flagship — State Project Doccie',
    defaultAmount: 5000,
    icon: Film,
  },
];

export const walletGroups: WalletGroup[] = walletGroupBase.map((group) => ({
  ...group,
  configured: isWalletConfigured(group.id),
  programs: programsForGroup(group.id),
}));

export function getWalletGroup(walletId: string): WalletGroup {
  return walletGroups.find((g) => g.id === walletId) ?? walletGroups[0];
}

export function getWalletProgram(group: WalletGroup, programId?: string): WalletProgram | null {
  if (!programId) return null;
  return group.programs.find((p) => p.id === programId) ?? null;
}

export function buildWalletMemo(walletId: string, programId?: string): string {
  const group = getWalletGroup(walletId);
  const program = getWalletProgram(group, programId);
  return program ? program.memo : group.memo;
}

export function defaultWalletAmount(walletId: string, programId?: string): number {
  const group = getWalletGroup(walletId);
  const program = getWalletProgram(group, programId);
  return program?.defaultAmount ?? group.defaultAmount;
}
