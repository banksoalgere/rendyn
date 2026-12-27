'use client';

import { ScrollReveal } from '@/components/motion/scroll-reveal';

const steps = [
  { title: 'Choose a pattern', copy: 'Start with the interaction your reader needs.' },
  { title: 'Adapt the details', copy: 'Match the type, spacing and content to your product.' },
  { title: 'Check the result', copy: 'Try narrow screens, keyboard navigation and reduced motion.' },
];

export function ProcessSteps() {
  return (
    <section aria-label="Build process" className="grid gap-6 md:grid-cols-3">
      {steps.map((step) => (
        <ScrollReveal key={step.title} y={12} blur={0} duration={0.35} amount="some" once>
          <article className="rounded-xl border p-6">
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        </ScrollReveal>
      ))}
    </section>
  );
}
