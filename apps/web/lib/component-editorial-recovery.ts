import type { ComponentEditorial } from './component-editorial';
import imageJob from '../../../examples/component-recipes/image-job.tsx?raw';
import approvalDecision from '../../../examples/component-recipes/approval-decision.tsx?raw';
import pixelArtwork from '../../../examples/component-recipes/pixel-artwork.tsx?raw';
import scrollReveal from '../../../examples/component-recipes/scroll-reveal.tsx?raw';
import animatedBeam from '../../../examples/component-recipes/animated-beam.tsx?raw';

// Usage notes are checked against the pinned source in catalog/components.
// They describe UI integration, not completed backend integrations or benchmarks.
export const recoveryComponentEditorial: Record<string, ComponentEditorial> = {
  'image-generation': {
    updatedAt: '2026-11-05',
    title: 'React Image Generation UI: Status & Retry Example | Rendyn',
    description: 'Connect a React image-generation preview to queued, refining, complete and error states. Includes retry wiring, reserved image space and accessible labels.',
    intro: 'Image Generation displays the state of an image job without replacing its reserved media area. Your application supplies the job status and finished image; this component does not call an image model.',
    useCase: 'Use this wrapper for a project-cover generator. Pass status from your job API or event stream, and supply imageUrl when the result is available. The same 4:3 area remains reserved while the job is pending, complete or failed.',
    setup: 'Copy the ImageGeneration source and its ease, hover-capability and cn helpers from the Code tab. This is a client component. Supply your own image URL and retry handler; the example does not start a job or contact a provider.',
    example: { title: 'Display a job state supplied by your application', code: imageJob, explanation: 'The parent owns status and imageUrl. The wrapper supplies one accessible description and uses an empty alt on the nested image to avoid repeating it. Call onRetry only through your existing authorized job flow. Set complete after a usable result is available, not merely after receiving a job identifier.' },
    controls: [
      { name: 'status / statusText', description: 'The imported states are queued, generating, refining, complete and error. statusText overrides the visible status. There is no cancelled state; design cancellation in the parent rather than inventing a prop value.' },
      { name: 'aspectRatio / size', description: 'aspectRatio reserves the media area. compact caps the width at 13rem; fluid fills its parent. Reserve the same ratio for the supplied image to avoid an unnecessary crop.' },
      { name: 'onRetry / showStatus', description: 'A retry button appears only in error state when onRetry exists. Keeping showStatus enabled preserves the component’s polite status announcements.' },
    ],
    considerations: [
      'This is a presentation component. Authenticate requests, authorize access to each job, rate-limit generation and reconcile retries on the server. A retry click is not proof a provider accepted a new job.',
      'The refining state can reveal a partial image; omit children until a preview is safe to show. The wrapper does not validate URLs, preload media or handle image-load errors for you.',
      'The pinned source uses reduced-motion preferences for its animation. Test status changes with assistive technology and keep descriptive text useful when the canvas effect is absent.',
    ],
    source: { name: 'beUI', url: 'https://beui.dev/components/agents/image-generation' },
    relatedSlugs: ['approval-card', 'streaming-response', 'prompt-input'],
  },
  'approval-card': {
    updatedAt: '2026-11-05',
    title: 'React Approval Card: Async Decision & Error Example | Rendyn',
    description: 'Build a React approval card with pending, submitting, approved and rejected states. See async decision handling, failure recovery and server-side boundaries.',
    intro: 'Approval Card presents a decision or a sequence of questions inside an agent interface. The parent controls the decision status; the component does not authorize an action or persist a review.',
    useCase: 'Ask a reviewer to accept or reject one proposed copy change. Keep the card in submitting state until the application confirms that the decision was recorded, then show the recorded outcome.',
    setup: 'Copy every returned file, including the approval-card types, disclosure, button, input, selection and motion helpers. The onDecision function below must call your application’s authorized decision endpoint and reject if the decision is not confirmed.',
    example: { title: 'Record an asynchronous decision before showing success', code: approvalDecision, explanation: 'The synchronous ref prevents repeated clicks within one render. The parent supplies persistence through onDecision; the callback must resolve only after an authoritative response. Failures return to pending and show an alert. For an uncertain network outcome, reconcile the existing decision before retrying.' },
    controls: [
      { name: 'status', description: 'Control pending, submitting, approved, rejected, changes-requested or answered. Clicking Approve does not automatically change this prop or save anything.' },
      { name: 'onApprove / onReject / onRequestChanges', description: 'Callbacks report intent. Pass only the actions your workflow supports, and derive their availability from server-authorized state.' },
      { name: 'questions / answers / step', description: 'Question mode uses questions plus controlled answers and step, or defaultAnswers and defaultStep for local state. In question mode, onSubmit receives the answer record. Validate question IDs and allowed answers on the server.' },
    ],
    considerations: [
      'An approval card is not an access-control mechanism. Bind a recorded decision to the authenticated reviewer, exact proposal revision and allowed state transition on the server.',
      'The local busy flag only protects this mounted UI from repeated clicks. Use server-side idempotency and conflict handling for reloads, concurrent reviewers and uncertain responses.',
      'The imported card does not provide an error status. Keep failures in parent state as shown. Test focus and announcements when the interactive content collapses into the result.',
    ],
    source: { name: 'beUI', url: 'https://beui.dev/components/agents/approval-card' },
    relatedSlugs: ['file-diff', 'tool-approval', 'image-generation'],
  },
  'magicui-pixel-image': {
    updatedAt: '2026-11-05',
    title: 'React Pixel Image Reveal: Accessible Wrapper Example | Rendyn',
    description: 'Use a tiled React image reveal with a single text alternative and a static reduced-motion view. Covers grid limits, timing and the imported source’s constraints.',
    intro: 'Pixel Image reveals an image through independently fading clipped tiles. This is a tiled entrance effect, rather than an image editor or a pixel-art conversion algorithm.',
    useCase: 'Use a decorative project image beside a real caption. Hide the repeated tile images from assistive technology and show a plain image when reduced motion is requested.',
    setup: 'Copy PixelImage and provide the cn helper it imports. Use React, Tailwind CSS and the image you have permission to display. This source has fixed square sizing; it does not accept alt, className or width props.',
    example: { title: 'Describe the image once and provide a static alternative', code: pixelArtwork, explanation: 'The figure caption describes the image in both views. The server renders a plain image; useSyncExternalStore switches to the decorative effect after hydration. aria-hidden removes repeated tile descriptions, while Tailwind’s motion-reduce variant retains the plain image for reduced motion. Keep linked images and essential actions outside the hidden effect.' },
    controls: [
      { name: 'grid / customGrid', description: 'Use 6x4, 8x8, 8x3, 4x6 or 3x8. customGrid accepts integer rows and cols from 1 to 16. Invalid custom grids fall back to grid; pass a known preset because this version does not guard an unknown grid string.' },
      { name: 'pixelFadeInDuration / maxAnimationDelay', description: 'Both use milliseconds. Duration is per tile; the random delay is at most maxAnimationDelay. A denser grid creates more DOM and img elements, so measure it on the devices you support.' },
      { name: 'grayscaleAnimation / colorRevealDelay', description: 'Color reveal is a separate timer. The pinned source defaults to a 1,300ms delay, even if newer upstream documentation differs. Set grayscaleAnimation={false} to skip the color transition.' },
    ],
    considerations: [
      'The source emits one img per tile, each with a generic piece alt. The wrapper addresses the repeated accessible descriptions without changing imported source or its licence.',
      'Tile delays use Math.random during render. This can cause server/client style differences when the imported effect is rendered directly on the server. The wrapper mounts that effect after hydration and reserves its square area; it does not suppress hydration warnings or change the pinned source.',
      'The effect starts on mount, not on scroll or after successful image loading. It has no error fallback and no built-in reduced-motion handling. The CSS fallback shown still mounts the hidden effect; adapt the source if you also need to avoid its work.',
    ],
    source: { name: 'Magic UI', url: 'https://magicui.design/docs/components/pixel-image' },
    relatedSlugs: ['magicui-blur-fade', 'magicui-video-text', 'scroll-animation'],
  },
  'scroll-animation': {
    updatedAt: '2026-11-05',
    title: 'React Scroll Animation: Reveal Without Smooth Scroll | Rendyn',
    description: 'Reveal React content as it enters view without replacing native scrolling. Includes ScrollReveal controls, visibility thresholds and reduced-motion limitations.',
    intro: 'Scroll Animation includes separate reveal, parallax, progress and smooth-scroll helpers. Use ScrollReveal on its own when you only need content to enter as the reader scrolls.',
    useCase: 'Reveal three process cards on a marketing page while preserving native scrolling. The example removes blur, uses a short duration and triggers when some of each card enters the viewport.',
    setup: 'Copy scroll-reveal.tsx, ease and cn from the returned files. This example needs React, Motion and the utility dependencies, but does not need the Lenis provider. Install Lenis if you choose the separate smooth-scroll helpers.',
    example: { title: 'Reveal a short process without changing scrolling behavior', code: scrollReveal, explanation: 'Each card has its own intersection observer target. once keeps cards visible after their first reveal. amount="some" avoids requiring an entire tall card to fit inside the viewport. Keep critical headings and primary navigation outside animated wrappers.' },
    controls: [
      { name: 'y / blur / duration / delay', description: 'y and blur use pixels; duration and delay use seconds. This version does not clamp blur despite the source comment, so choose a small non-negative value explicitly.' },
      { name: 'once / amount', description: 'once defaults to true. amount accepts some, all or a threshold from zero to one. all can leave tall content unrevealed when it never fits inside the viewport.' },
      { name: 'root', description: 'Pass a ref to a real scroll container for contained scrolling. Omit it to observe the browser viewport. ScrollReveal does not require SmoothScroll context.' },
    ],
    considerations: [
      'Reduced motion removes translation and blur, but this source retains an opacity transition and the supplied duration and delay. For a fully static view, use plain content or explicitly adapt those transitions.',
      'Content initially has zero opacity until the observer reports it visible. Verify hydration, JavaScript failure and printing in your application; do not put the only copy of essential navigation behind the effect.',
      'Reveal, smooth scrolling and scroll progress solve different problems. Add only the helpers you need, and check keyboard navigation, anchors and nested scroll regions before adding a smooth-scroll provider.',
    ],
    source: { name: 'beUI', url: 'https://beui.dev/components/motion/scroll-animation' },
    relatedSlugs: ['magicui-blur-fade', 'magicui-scroll-progress', 'magicui-text-reveal'],
  },
  'magicui-animated-beam': {
    updatedAt: '2026-11-05',
    title: 'React Animated Beam: Refs & Connection Diagram Example | Rendyn',
    description: 'Connect two React elements with an animated SVG beam. Includes container refs, positioning, reduced-motion styling and troubleshooting for missing paths.',
    intro: 'Animated Beam draws an SVG path between the centres of two referenced elements. Use it to illustrate a relationship between systems while explaining that relationship in ordinary text.',
    useCase: 'Illustrate an app sending content to a search index. The labels and caption carry the meaning; the moving gradient is decorative and does not represent a live connection or measured data flow.',
    setup: 'Copy AnimatedBeam and its cn utility, install Motion and use a client component. The outer diagram must be relatively positioned and have a measurable width and height. Attach refs to real DOM elements rather than components that do not forward them.',
    example: { title: 'Connect two labelled nodes inside a measured container', code: animatedBeam, explanation: 'containerRef defines the coordinate system. fromRef and toRef identify the endpoints. The SVG is absolutely positioned relative to the outer container, and the labels sit above it. The motion-reduce class hides the decorative beam while leaving both labels and the relationship caption visible.' },
    controls: [
      { name: 'containerRef / fromRef / toRef', description: 'All three refs must resolve to mounted HTML elements. A missing ref or zero-size container leaves no useful path to draw. This version observes container resize, not every endpoint layout change.' },
      { name: 'curvature / offsets', description: 'curvature moves the quadratic control point vertically. startXOffset, startYOffset, endXOffset and endYOffset shift endpoint centres in pixels; recheck small screens after changing them.' },
      { name: 'duration / repeat / path styling', description: 'duration is seconds per gradient pass; repeat defaults to Infinity. pathColor and pathOpacity style the base path, while gradientStartColor and gradientStopColor style the moving overlay.' },
    ],
    considerations: [
      'This is a visual diagram, not a network client. Keep the actual relationship in text, and do not label a decorative animation as live traffic.',
      'The imported source has no built-in reduced-motion handling. The example hides it with CSS; that does not unmount its animation. Adapt the source or conditionally mount it if avoiding animation work is also required.',
      'If the beam is missing, inspect all three refs, container dimensions and relative positioning. If endpoints move without the container resizing, this source may need an additional layout update mechanism.',
    ],
    source: { name: 'Magic UI', url: 'https://magicui.design/docs/components/animated-beam' },
    relatedSlugs: ['magicui-orbiting-circles', 'magicui-icon-cloud', 'magicui-border-beam'],
  },
};
