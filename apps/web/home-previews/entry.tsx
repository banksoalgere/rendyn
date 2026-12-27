import type { ComponentType } from 'react';
export { PreviewErrorBoundary } from '../app/components/preview-error-boundary';
import { HomeCarouselPreview, HomeShaderPreview } from '../../preview/presentation/homepage';
import { ExpandableControlPreview } from '../../preview/vendor-root/components/previews/motion/expandable-control.preview';
import { LandingBeam, LandingGlobe, LandingModal, LandingTabs } from './landing-examples';

// Only these reviewed demos may run in the small homepage document. Never turn
// a URL or postMessage value into a module path or executable source.
export const previews: Record<string, ComponentType> = {
  'cylinder-carousel': () => <HomeCarouselPreview compact />,
  'shader-background': () => <HomeShaderPreview compact />,
  'expandable-control': ExpandableControlPreview,
  'magicui-animated-beam': LandingBeam,
  'magicui-globe': LandingGlobe,
  'morphing-modal': LandingModal,
  tabs: LandingTabs,
};
