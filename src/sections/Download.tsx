import { ArrowRight, Check, Download as DownloadIcon } from '@phosphor-icons/react'

import { Aurora } from '../components/Aurora'
import { Button } from '../components/Button'
import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { download } from '../content'

export function Download() {
  return (
    <section id="download" className="scroll-mt-24 py-12">
      <Container>
        <Reveal>
          <div className="depth relative overflow-hidden rounded-[32px] bg-surface px-6 py-16 text-center shadow-glow sm:px-12 sm:py-20">
            <Aurora intensity={0.7} />
            <div aria-hidden className="grid-lines absolute inset-0" />
            <div aria-hidden className="noise pointer-events-none absolute inset-0" />

            <div className="relative mx-auto max-w-2xl">
              <p className="text-[13px] font-medium text-accent">{download.eyebrow}</p>
              <h2 className="mt-3 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[48px]">
                {download.title}
              </h2>
              <p className="mt-4 text-pretty text-[16px] leading-relaxed text-muted sm:text-[18px]">{download.description}</p>

              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Button size="lg" href={download.primary.href} className="w-full sm:w-auto">
                  <DownloadIcon />
                  {download.primary.label}
                  <ArrowRight />
                </Button>
                <Button size="lg" variant="secondary" href={download.secondary.href} className="w-full sm:w-auto">
                  {download.secondary.label}
                </Button>
              </div>

              <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted">
                {download.meta.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <Check className="size-3.5 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[12px] text-faint">{download.note}</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
