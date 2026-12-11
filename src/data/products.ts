/**
 * Product categories.
 *
 * These are INDICATIVE biomass product families. Edit, add or remove entries to
 * match what NS Energy Industries actually manufactures: the grid, the product
 * detail pages, the footer and the sitemap all update from this file.
 */
import type { ImageMetadata } from 'astro';
import { Box, Flame, Layers, Package, Sprout, Trees } from '@lucide/astro';

import pellets from '../assets/images/wood-pellets.jpg';
import feedstock from '../assets/images/woody-feedstock.jpg';
import board from '../assets/images/particle-board.jpg';
import biochar from '../assets/images/biochar.jpg';
import moulded from '../assets/images/moulded-fibre.jpg';
import bale from '../assets/images/bagasse-bale.jpg';

export interface Product {
  slug: string;
  name: string;
  category: string;
  icon: typeof Flame;
  image: ImageMetadata;
  alt: string;
  summary: string;
  overview: string[];
  applications: string[];
  /** Topics a buyer would typically confirm. Deliberately not numeric claims. */
  specificationTopics: string[];
}

export const products: Product[] = [
  {
    slug: 'biomass-pellets',
    name: 'Biomass Pellets',
    category: 'Solid biofuels',
    icon: Flame,
    image: pellets,
    alt: 'Close view of a bed of compressed biomass pellets',
    summary:
      'Densified biomass fuel engineered for consistent handling, storage and combustion in heat and power applications.',
    overview: [
      'Pelletizing turns loose, variable biomass into a dense and uniform fuel that is easier to move, store and meter.',
      'Feedstock preparation, moisture control and die selection are managed together, because each one shapes how the finished pellet behaves in service.',
    ],
    applications: ['Industrial process heat', 'Boiler and co-firing fuel', 'District and commercial heating'],
    specificationTopics: ['Feedstock blend', 'Diameter and length', 'Moisture and ash profile', 'Bulk or bagged supply'],
  },
  {
    slug: 'processed-feedstock',
    name: 'Processed Biomass Feedstock',
    category: 'Raw material supply',
    icon: Trees,
    image: feedstock,
    alt: 'Large pile of chipped woody biomass ready for processing',
    summary:
      'Screened and size-graded woody and agricultural biomass, prepared as a dependable input for downstream manufacturing.',
    overview: [
      'A reliable process starts with a reliable input. Chipping, screening and conditioning convert residues into feedstock with predictable physical characteristics.',
      'Material is handled by source and grade so that it can be matched to the needs of each downstream application.',
    ],
    applications: ['Energy generation', 'Panel and fibre manufacturing', 'Thermal conversion processes'],
    specificationTopics: ['Source material', 'Particle size distribution', 'Moisture target', 'Delivery frequency'],
  },
  {
    slug: 'bio-composite-panels',
    name: 'Bio-based Panels',
    category: 'Engineered materials',
    icon: Layers,
    image: board,
    alt: 'Cross-section of a dense engineered board made from biomass particles',
    summary:
      'Engineered boards formed from lignocellulosic particles and fibres for interiors, furniture and construction use.',
    overview: [
      'Particles and fibres are graded, blended, formed and pressed into stable panel materials.',
      'Panel structure can be tuned through particle geometry, layering and binder selection to suit the intended use.',
    ],
    applications: ['Furniture components', 'Interior fit-out', 'Non-structural building elements'],
    specificationTopics: ['Thickness and format', 'Density class', 'Binder system', 'Surface finish'],
  },
  {
    slug: 'biochar',
    name: 'Biochar & Carbon Materials',
    category: 'Carbon materials',
    icon: Box,
    image: biochar,
    alt: 'Heap of dark, granular biochar',
    summary:
      'Carbon-rich material produced by heating biomass in a low-oxygen environment, for soil, filtration and material uses.',
    overview: [
      'Controlled thermal conversion transforms biomass into a porous, carbon-rich solid.',
      'Feedstock and process temperature influence porosity and chemistry, so grades are defined around the target application.',
    ],
    applications: ['Soil conditioning blends', 'Filtration media', 'Additives for composite materials'],
    specificationTopics: ['Feedstock origin', 'Particle grade', 'Carbon and ash profile', 'Application requirements'],
  },
  {
    slug: 'moulded-fibre',
    name: 'Moulded Fibre Products',
    category: 'Bio-based packaging',
    icon: Package,
    image: moulded,
    alt: 'Set of white moulded plant-fibre trays, lids and cutlery on a blue surface',
    summary:
      'Formed plant-fibre items that offer a bio-based option for protective packaging and food-service formats.',
    overview: [
      'Prepared plant fibre is formed into three-dimensional shapes designed around the product it protects or carries.',
      'Geometry, fibre blend and finishing are developed together to balance strength, appearance and end-of-life options.',
    ],
    applications: ['Protective packaging inserts', 'Trays and containers', 'Food-service formats'],
    specificationTopics: ['Form design', 'Fibre blend', 'Barrier requirements', 'Annual volume'],
  },
  {
    slug: 'agricultural-fibre',
    name: 'Agricultural Fibre Bales',
    category: 'Agro-residue materials',
    icon: Sprout,
    image: bale,
    alt: 'Compressed and strapped bale of pale agricultural fibre',
    summary:
      'Residues such as bagasse and straw, cleaned, conditioned and baled for fibre-based manufacturing supply chains.',
    overview: [
      'Seasonal agricultural residues become a transportable industrial raw material through cleaning, conditioning and compaction.',
      'Consistent baling supports efficient storage and helps downstream plants plan their production.',
    ],
    applications: ['Pulp and moulded fibre', 'Panel manufacturing', 'Bio-based material development'],
    specificationTopics: ['Residue type', 'Bale dimensions', 'Moisture target', 'Seasonal availability'],
  },
];
