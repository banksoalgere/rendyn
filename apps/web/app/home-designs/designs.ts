import type { ComponentPreviewData } from '../../lib/component-preview';
import { catalogueEntries } from '../../lib/catalogue';
import { getComponentPreview } from '../../lib/component-preview';

const examples = {
  beam: 'magicui-animated-beam',
  carousel: 'cylinder-carousel',
  control: 'expandable-control',
  globe: 'magicui-globe',
  modal: 'morphing-modal',
  shader: 'shader-background',
  tabs: 'tabs',
} as const;

interface HomeDesign {
  id: string;
  name: string;
  headline: readonly [string, string];
  description: string;
  examples: readonly [keyof typeof examples, keyof typeof examples, keyof typeof examples];
  darkPreviews?: boolean;
}

export const homeDesigns = [
  {
    id: 'overdrive', name: 'Overdrive',
    headline: ['UI IN', 'OVERDRIVE.'],
    description: 'We curate open-source React components from Magic UI, beUI and Kibo UI alongside custom work. Get the source through MCP.',
    examples: ['carousel', 'control', 'modal'], darkPreviews: true,
  },
  {
    id: 'parts-bin', name: 'The Parts Bin',
    headline: ['BUILD', 'WITH THESE.'],
    description: 'Pick a part, see it work, take the React source. Every component is free to use.',
    examples: ['control', 'tabs', 'modal'],
  },
  {
    id: 'afterimage', name: 'Afterimage',
    headline: ['MAKE IT', 'MOVE.'],
    description: 'Live React components for the interactions people remember. Take the full source through MCP.',
    examples: ['shader', 'carousel', 'beam'], darkPreviews: true,
  },
  {
    id: 'peel', name: 'Peel Here',
    headline: ['OPEN FOR', 'GOOD UI.'],
    description: 'Try a component, peel back the source, and make it yours. Works with the coding agent you already use.',
    examples: ['tabs', 'beam', 'modal'],
  },
  {
    id: 'terminal', name: 'UI Shell',
    headline: ['UI in.', 'Code out.'],
    description: 'A React component library your coding agent can search, preview and read over MCP.',
    examples: ['control', 'beam', 'tabs'], darkPreviews: true,
  },
  {
    id: 'redline', name: 'Redline',
    headline: ['BUILD AT', 'FULL SPEED.'],
    description: 'Start with the interaction you want. Give your agent the working React component and its source.',
    examples: ['beam', 'carousel', 'control'], darkPreviews: true,
  },
  {
    id: 'x-ray', name: 'X-Ray',
    headline: ['LOOK', 'INSIDE.'],
    description: 'Every preview opens up to complete React source. Inspect the parts and bring them into your own build.',
    examples: ['modal', 'tabs', 'globe'], darkPreviews: true,
  },
  {
    id: 'collage', name: 'Cut & Paste',
    headline: ['CUT.', 'PASTE. PLAY.'],
    description: 'Try a few pieces from the library. Copy the React source or hand it to your agent through MCP.',
    examples: ['carousel', 'control', 'shader'],
  },
  {
    id: 'no-instructions', name: 'No Instructions',
    headline: ['TAKE', 'ANYTHING.'],
    description: 'Free React components, with the code that makes them work. Yours to try, copy and change.',
    examples: ['modal', 'control', 'tabs'],
  },
  {
    id: 'switchboard', name: 'Switchboard',
    headline: ['PATCH IT', 'IN.'],
    description: 'Test the parts of an interface, then plug their complete React source into your coding agent with MCP.',
    examples: ['beam', 'tabs', 'control'], darkPreviews: true,
  },
] as const satisfies readonly HomeDesign[];

export type HomeDesignId = (typeof homeDesigns)[number]['id'];
export const defaultHomeDesign = homeDesigns[0];

const catalogueBySlug = new Map(catalogueEntries.map((entry) => [entry.slug, entry]));
const previews = Object.fromEntries(
  Object.entries(examples).map(([key, slug]) => {
    const entry = catalogueBySlug.get(slug);
    if (!entry) throw new Error(`Missing landing page example: ${slug}`);
    return [key, getComponentPreview(entry)];
  }),
) as Record<keyof typeof examples, ComponentPreviewData>;

export function getHomeExamples(design: HomeDesign) {
  return design.examples.map((key) => previews[key]);
}

export function usesDarkPreviews(design: HomeDesign) {
  return design.darkPreviews ?? false;
}
