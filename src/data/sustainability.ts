import { Factory, Leaf, Recycle, ShieldCheck } from '@lucide/astro';

export const pillars = [
  {
    icon: Leaf,
    title: 'Biomass utilization',
    text: 'Residues from farming and forestry hold material and energy value. We focus on turning them into useful products rather than leaving that value unused.',
  },
  {
    icon: Factory,
    title: 'Responsible manufacturing',
    text: 'Process design considers people, plant and surroundings together, with attention to safe operation, dust and emissions control, and orderly sites.',
  },
  {
    icon: Recycle,
    title: 'Resource efficiency',
    text: 'We look for ways to recover heat, reduce rework and return process residues to productive use, so more of each tonne received does useful work.',
  },
  {
    icon: ShieldCheck,
    title: 'Environmental responsibility',
    text: 'Sound sourcing matters as much as processing. Origin, land stewardship and transport are part of how we assess a feedstock.',
  },
] as const;

export const resourceLoop = [
  { title: 'Renewable resource', text: 'Agricultural and forestry biomass' },
  { title: 'Responsible processing', text: 'Efficient, controlled conversion' },
  { title: 'Useful materials', text: 'Fuels, fibres, panels and carbon' },
  { title: 'Returned value', text: 'Residues recovered where practical' },
] as const;

export interface VerifiedStat {
  value: number;
  suffix?: string;
  label: string;
  /** Where the figure comes from, e.g. "FY2026 audited energy report". */
  source: string;
}

/**
 * Add ONLY verified company data here. The statistics band (with animated
 * counters) stays hidden while this list is empty.
 */
export const verifiedStats: VerifiedStat[] = [];
