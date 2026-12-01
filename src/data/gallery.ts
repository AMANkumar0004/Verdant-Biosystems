import type { ImageMetadata } from 'astro';
import coastal from '../assets/images/plant-coastal.jpg';
import aerial from '../assets/images/chip-yard-aerial.jpg';
import loading from '../assets/images/bagasse-loading.jpg';
import logs from '../assets/images/log-handling.jpg';
import silos from '../assets/images/silo-facility.jpg';
import finishing from '../assets/images/plywood-finishing.jpg';
import chips from '../assets/images/wood-chips.jpg';
import timber from '../assets/images/timber-stacks.jpg';

export interface GalleryItem {
  image: ImageMetadata;
  title: string;
  caption: string;
  alt: string;
}

/** Order matters: the layout is designed for eight items, with the first as the lead frame. */
export const gallery: GalleryItem[] = [
  {
    image: aerial,
    title: 'Feedstock yard',
    caption: 'Open storage of chipped biomass beside processing buildings.',
    alt: 'Aerial view of rows of wood chip piles next to industrial buildings',
  },
  {
    image: coastal,
    title: 'Biomass energy plant',
    caption: 'Boiler house and stack at an industrial biomass site.',
    alt: 'White biomass power plant building with a steel-framed exhaust stack',
  },
  {
    image: loading,
    title: 'Bulk handling',
    caption: 'Conveyed fibre being managed with mobile plant.',
    alt: 'Loader working beneath a conveyor discharging plant fibre onto a large stockpile',
  },
  {
    image: logs,
    title: 'Log intake',
    caption: 'Overhead lifting moves timber into the processing hall.',
    alt: 'Operator guiding logs lifted by an overhead hoist inside a mill',
  },
  {
    image: silos,
    title: 'Storage silos',
    caption: 'Enclosed storage keeps finished material dry before dispatch.',
    alt: 'Tall grey storage silos with delivery vehicles parked in front',
  },
  {
    image: finishing,
    title: 'Finishing station',
    caption: 'Panels are checked and prepared by hand before stacking.',
    alt: 'Worker preparing a stack of wood panels on a factory floor',
  },
  {
    image: chips,
    title: 'Sized material',
    caption: 'Graded wood chips awaiting the next process step.',
    alt: 'Mound of freshly chipped wood',
  },
  {
    image: timber,
    title: 'Timber supply',
    caption: 'Stacked roundwood at the start of the value chain.',
    alt: 'Two long stacks of cut logs along a forest track',
  },
];
