import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';

export type ProcessStep = { key: string; title: string; body: string };

type ProcessTimelineProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  steps: readonly ProcessStep[];
};

/**
 * Timeline numerada: vertical no mobile (linha à esquerda), horizontal no desktop (linha no topo).
 * Lista ordenada semântica — leitores de tela anunciam "item X de Y".
 */
export function ProcessTimeline({ id, eyebrow, title, description, steps }: ProcessTimelineProps) {
  return (
    <section aria-labelledby={id} className="bg-navy-950 py-section text-white">
      <Container>
        <Reveal>
          <SectionTitle
            id={id}
            surface="dark"
            eyebrow={eyebrow}
            title={title}
            description={description}
          />
        </Reveal>

        <ol className="relative mt-14 grid gap-10 md:mt-20 lg:grid-cols-5 lg:gap-6">
          {/* Linha conectora (decorativa) */}
          <span
            aria-hidden="true"
            className="absolute start-6 top-2 bottom-2 w-px bg-gold-500/30 lg:start-0 lg:end-0 lg:top-6 lg:bottom-auto lg:h-px lg:w-auto"
          />
          {steps.map((step, index) => (
            <Reveal
              as="li"
              key={step.key}
              delay={index * 0.08}
              className="relative flex gap-5 lg:flex-col lg:gap-6"
            >
              <span
                aria-hidden="true"
                className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-pill border border-gold-500 bg-navy-950 font-serif text-lg text-gold-500 lining-nums"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-2 pt-2 lg:pe-2 lg:pt-0">
                <h3 className="font-serif text-xl font-medium text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-inverse">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
