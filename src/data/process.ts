import type { ImageMetadata } from 'astro';
import rawMaterials from '../assets/images/chip-heaps.jpg';
import machinery from '../assets/images/pellet-die.jpg';
import production from '../assets/images/plywood-line.jpg';
import quality from '../assets/images/lab-pipettes.jpg';
import finished from '../assets/images/bagasse-bale.jpg';

export interface ProcessStep {
  title: string;
  stage: string;
  description: string;
  focus: string[];
  image: ImageMetadata;
  alt: string;
}

export const processSteps: ProcessStep[] = [
  {
    stage: 'Raw materials',
    title: 'Sourcing and receiving biomass',
    description:
      'Woody and agricultural residues arrive from the supply chain and are inspected, sorted and stored by type, so that every batch begins with a known input.',
    focus: ['Source identification', 'Intake inspection', 'Segregated storage'],
    image: rawMaterials,
    alt: 'Long heaps of chipped woody biomass stored in an open yard',
  },
  {
    stage: 'Processing machinery',
    title: 'Preparing and transforming',
    description:
      'Size reduction, screening, drying and densification equipment convert variable material into a controlled process stream.',
    focus: ['Size reduction', 'Moisture conditioning', 'Densification'],
    image: machinery,
    alt: 'Ring die and rollers inside an industrial pellet mill',
  },
  {
    stage: 'Production lines',
    title: 'Manufacturing at line scale',
    description:
      'Forming, pressing and finishing stations are organized as connected lines, with defined handovers and operator oversight at each stage.',
    focus: ['Forming and pressing', 'Line coordination', 'Operator oversight'],
    image: production,
    alt: 'Factory floor with stacked panels moving through a production line',
  },
  {
    stage: 'Quality control',
    title: 'Testing and verification',
    description:
      'Samples are checked against agreed requirements. Findings feed back to intake and process settings so that variation is addressed at its source.',
    focus: ['Sampling plans', 'Laboratory checks', 'Process feedback'],
    image: quality,
    alt: 'Multi-channel pipette dispensing samples during laboratory analysis',
  },
  {
    stage: 'Finished products',
    title: 'Packing and dispatch',
    description:
      'Approved material is compacted, packed and labelled for safe transport, ready to enter our customers’ own production.',
    focus: ['Compaction and packing', 'Batch labelling', 'Dispatch planning'],
    image: finished,
    alt: 'Finished, strapped bale of processed plant fibre',
  },
];
