import { Monitor, MonitorPlay, ShieldCheck, TextT, Translate, VideoCamera, WifiSlash } from '@phosphor-icons/react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { compatible } from '../content'

// Not a customer wall: these are the things the app is already known to work
// with, so nothing here has to be invented.
const marks: Record<string, ReactElement> = {
  monitor: <Monitor />,
  video: <VideoCamera />,
  'monitor-play': <MonitorPlay />,
  projector: <MonitorPlay />,
  type: <TextT />,
  languages: <Translate />,
  'wifi-off': <WifiSlash />,
  'shield-check': <ShieldCheck />,
}

export function LogoCloud() {
  const doubled = [...compatible.items, ...compatible.items]
  return (
    <section className="py-12">
      <Container>
        <Reveal>
          <p className="text-center text-[13px] text-faint">{compatible.title}</p>
        </Reveal>
        <div className="section-mask relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="flex w-max animate-marquee items-center gap-12 pr-12 hover:[animation-play-state:paused]">
            {doubled.map((item, i) => (
              <li
                key={`${item.label}-${i}`}
                className="flex items-center gap-2.5 text-[16px] font-medium tracking-tight text-fg/45 [&_svg]:size-5"
              >
                {marks[item.icon]}
                <span className={item.icon === 'languages' ? 'font-tamil' : undefined}>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-lg text-balance text-center text-[13px] leading-relaxed text-faint">
            Main on the projector, Lower on the stream — assign either to any screen, with no capture card, second computer or account.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
