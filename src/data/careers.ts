import { Cog, FlaskConical, Truck, Wrench } from '@lucide/astro';

export const disciplines = [
  {
    icon: Cog,
    title: 'Process & Engineering',
    text: 'Design, improve and scale the systems that turn biomass into dependable materials.',
  },
  {
    icon: Wrench,
    title: 'Operations & Maintenance',
    text: 'Run production lines safely and keep critical equipment performing.',
  },
  {
    icon: FlaskConical,
    title: 'Quality & Development',
    text: 'Test, learn and refine, from incoming feedstock to finished product.',
  },
  {
    icon: Truck,
    title: 'Supply Chain & Commercial',
    text: 'Connect growers, suppliers, logistics partners and customers.',
  },
] as const;

/** Options shown in the application form. Edit to match open roles. */
export const positions = [
  'Process Engineering',
  'Production & Operations',
  'Maintenance',
  'Quality & Laboratory',
  'Supply Chain & Feedstock',
  'Sales & Corporate Functions',
  'General application',
] as const;
