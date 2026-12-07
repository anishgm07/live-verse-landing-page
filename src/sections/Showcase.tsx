import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { Container } from '../components/Container'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { showcase } from '../content'
import { cx } from '../lib/cx'

export function Showcase() {
  const [active, setActive] = useState(showcase.tabs[0].key)
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={showcase.eyebrow} title={showcase.title} align="left" />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <Reveal className="min-w-0">
            <ul className="-mx-1 flex snap-x snap-mandatory gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:mx-0 lg:snap-none lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {showcase.tabs.map((tab) => {
                const isActive = tab.key === active
                return (
                  <li key={tab.key} className="shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={() => setActive(tab.key)}
                      aria-pressed={isActive}
                      className={cx(
                        'relative whitespace-nowrap rounded-full px-4 py-2 text-left transition-colors lg:w-full lg:whitespace-normal lg:rounded-card-sm lg:px-5 lg:py-4',
                        isActive ? 'bg-surface' : 'hover:bg-white/[0.03]',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="showcase-active"
                          className="depth absolute inset-0 rounded-full lg:rounded-card-sm"
                          transition={{ type: 'spring', stiffness: 400, damping: 36 }}
                        />
                      )}
                      <span className={cx('relative block text-[14px] font-semibold lg:text-[16px]', isActive ? 'text-fg' : 'text-muted')}>
                        {tab.title}
                      </span>
                      <span className="relative mt-1 hidden text-[14px] leading-relaxed text-muted lg:block">{tab.description}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-24">
            <div className="depth relative min-h-[420px] overflow-hidden rounded-card bg-surface shadow-glow sm:aspect-[16/10] sm:min-h-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 12, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative p-5 sm:absolute sm:inset-0 sm:p-7"
                >
                  {active === 'verses' && <VersesPanel />}
                  {active === 'queue' && <QueuePanel />}
                  {active === 'visuals' && <VisualsPanel />}
                  {active === 'output' && <OutputPanel />}
                  {active === 'design' && <DesignPanel />}
                  {active === 'presets' && <PresetsPanel />}
                  {active === 'settings' && <SettingsPanel />}
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

const chapter = [
  {
    n: 14,
    text: 'And as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up:',
  },
  {
    n: 15,
    text: 'That whosoever believeth in him should not perish, but have eternal life.',
  },
  {
    n: 16,
    text: (
      <>
        For God so loved the <span className="rounded-[3px] bg-accent/25 px-0.5 text-fg">world</span>, that he gave
        his only begotten Son, that whosoever believeth in him should not perish.
      </>
    ),
  },
  {
    n: 17,
    text: 'For God sent not his Son into the world to condemn the world; but that the world through him might be saved.',
  },
  {
    n: 18,
    text: 'He that believeth on him is not condemned: but he that believeth not is condemned already.',
  },
]

function VersesPanel() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">John 3</span>
          <span className="text-[11px] text-faint">Chapter 3 of 21</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-muted">
          <span className="depth relative grid size-6 place-items-center rounded-[7px]">‹</span>
          <span className="depth relative grid size-6 place-items-center rounded-[7px]">›</span>
        </div>
      </div>

      <ul className="mt-2 flex min-h-0 flex-col gap-0.5 overflow-hidden">
        {chapter.map((verse, i) => (
          <motion.li
            key={verse.n}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={cx(
              'relative flex items-start gap-3 rounded-[9px] py-1.5 pl-3 pr-3',
              verse.n === 16 ? 'bg-white/[0.06]' : 'hover:bg-white/[0.02]',
            )}
          >
            {verse.n === 16 && <span className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-accent" />}
            <span className={cx('w-4 shrink-0 pt-0.5 text-[10px] tabular-nums', verse.n === 16 ? 'text-accent' : 'text-faint')}>
              {verse.n}
            </span>
            <p className={cx('line-clamp-2 text-[12px] leading-snug', verse.n === 16 ? 'text-fg' : 'text-muted')}>
              {verse.text}
            </p>
          </motion.li>
        ))}
      </ul>

      <p className="mt-auto pt-2 text-[10px] text-faint">Click a verse to project it · right-click to queue · H marks words</p>
    </div>
  )
}

const playlist = [
  { ref: 'John 3:16', text: 'For God so loved the world, that he gave his only begotten Son…' },
  { ref: 'Romans 8:28', text: 'And we know that all things work together for good to them that love God…' },
  { ref: 'சங்கீதம் 37:4', text: 'உன் மனதின் விருப்பங்களைக் கர்த்தரிடத்தில் வை…', tamil: true },
  { ref: '1 John 1:9', text: 'If we confess our sins, he is faithful and just to forgive us our sins…' },
]

function QueuePanel() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">Queue</span>
          <span className="text-[11px] text-faint">4 slides</span>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-muted">
          <span className="depth relative grid size-6 place-items-center rounded-[7px]">↑</span>
          <span className="depth relative grid size-6 place-items-center rounded-[7px]">↓</span>
          <span className="depth relative grid size-6 place-items-center rounded-[7px]">×</span>
          <span className="depth relative grid h-6 min-w-6 place-items-center rounded-[7px] px-2">Clear</span>
        </div>
      </div>

      <ul className="mt-2 flex min-h-0 flex-col gap-1 overflow-hidden">
        {playlist.map((item, i) => (
          <motion.li
            key={item.ref}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className={cx(
              'relative flex items-center gap-3 rounded-[10px] py-2 pl-3 pr-3',
              i === 0 ? 'bg-white/[0.06]' : 'bg-white/[0.015]',
            )}
          >
            {i === 0 && <span className="absolute inset-y-2 left-0 w-[2px] rounded-full bg-accent" />}
            <div className="min-w-0 flex-1">
              <p className={cx('truncate text-[12px]', i === 0 ? 'text-fg' : 'text-muted', item.tamil && 'font-tamil')}>
                {item.ref}
              </p>
              <p className={cx('truncate text-[11px] text-faint', item.tamil && 'font-tamil')}>{item.text}</p>
            </div>
            {i === 0 && <span className="shrink-0 rounded-[5px] bg-accent/15 px-1.5 py-0.5 text-[9px] text-accent">LIVE</span>}
          </motion.li>
        ))}
      </ul>

      <div className="mt-auto flex items-center justify-between pt-2 text-[10px] text-faint">
        <span>← → step through live</span>
        <span>Left/Right changes what the room sees</span>
      </div>
    </div>
  )
}

const screens = [
  { id: '1', label: 'DELL U2422H', detail: '1920 × 1080 · primary', role: 'Main' },
  { id: '2', label: 'EPSON EB-X06', detail: '1024 × 768 · extended', role: 'Lower' },
  { id: '3', label: 'OBS canvas', detail: 'captured, not a display', role: 'Lower' },
]

function VisualsPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">Visuals</span>
          <span className="text-[11px] text-faint">2 screens detected</span>
        </div>
        <span className="depth relative rounded-[7px] px-2 py-1 text-[10px] text-muted">Identify Monitors</span>
      </div>

      <div className="relative min-h-0 flex-1 rounded-[10px] bg-white/[0.015] px-3 pb-3 pt-6">
        <span className="absolute left-3 top-2 text-[9px] uppercase tracking-[0.12em] text-faint">Display map</span>
        <div className="flex h-full items-center justify-center gap-3">
          {screens.slice(0, 2).map((screen, i) => (
            <motion.div
              key={screen.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={cx(
                'depth relative flex min-h-0 w-[46%] flex-col rounded-[10px] p-2.5',
                i === 0
                  ? 'bg-white/[0.06] [--depth-edge:rgb(181_206_165/0.6)]'
                  : 'bg-white/[0.02]',
              )}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-faint">Screen {screen.id}</span>
                <span
                  className={cx(
                    'shrink-0 rounded-[5px] px-1.5 py-0.5 text-[9px] font-medium',
                    i === 0 ? 'bg-accent/20 text-accent' : 'bg-white/[0.06] text-muted',
                  )}
                >
                  {i === 0 ? 'Presenting' : 'Available'}
                </span>
              </div>
              <div className="mt-2 aspect-[16/9] rounded-[7px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#101410_65%)] shadow-[inset_0_0_20px_6px_rgb(0_0_0/0.45)]" />
              <p className="mt-2 truncate text-[11px] text-muted">{screen.label}</p>
              <p className="truncate text-[9px] text-faint">{screen.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="depth relative flex flex-wrap items-center gap-3 rounded-[10px] bg-black/40 px-3 py-2">
        <span className="shrink-0 text-[10px] text-faint">Transition</span>
        <div className="flex items-center gap-0.5 rounded-[7px] bg-white/[0.05] p-0.5 text-[10px]">
          <span className="rounded-[5px] bg-accent px-1.5 py-0.5 font-medium text-[#1b231c]">Cut</span>
          <span className="rounded-[5px] px-1.5 py-0.5 text-muted">Fade</span>
        </div>
        <span className="ml-auto text-[10px] text-faint">0.35 s</span>
      </div>
    </div>
  )
}

function OutputPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">Output</span>
          <span className="text-[11px] text-faint">3 screens detected</span>
        </div>
      </div>

      <div className="grid min-h-0 grid-cols-1 gap-2 sm:flex-1 sm:grid-cols-3">
        {screens.map((screen, i) => (
          <motion.div
            key={screen.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={cx(
              'depth relative grid min-h-0 grid-cols-[92px_minmax(0,1fr)] items-center gap-x-3 rounded-[10px] p-2.5 sm:flex sm:flex-col sm:items-stretch sm:gap-0',
              screen.role === 'Main' ? 'bg-white/[0.06] [--depth-edge:rgb(255_255_255/0.2)]' : 'bg-white/[0.02]',
            )}
          >
            <div className="col-start-2 row-start-1 flex items-center justify-between gap-2">
              <span className="truncate text-[10px] text-faint">Screen {screen.id}</span>
              <span
                className={cx(
                  'shrink-0 rounded-[5px] px-1.5 py-0.5 text-[9px] font-medium',
                  screen.role === 'Main' ? 'bg-accent/20 text-accent' : 'bg-white/[0.07] text-muted',
                )}
              >
                {screen.role}
              </span>
            </div>
            <div className="col-start-1 row-span-3 row-start-1 aspect-[16/9] w-[92px] rounded-[7px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#101410_65%)] shadow-[inset_0_0_20px_6px_rgb(0_0_0/0.45)] sm:mt-2 sm:w-auto" />
            <p className="col-start-2 row-start-2 mt-0.5 truncate text-[11px] text-muted sm:mt-2">{screen.label}</p>
            <p className="col-start-2 row-start-3 truncate text-[9px] text-faint">{screen.detail}</p>
          </motion.div>
        ))}
      </div>

      <div className="depth relative flex items-center gap-3 rounded-[10px] bg-black/40 px-3 py-2">
        <span className="shrink-0 rounded-[5px] bg-accent/20 px-1.5 py-0.5 text-[9px] font-medium text-accent">Lower</span>
        <p className="min-w-0 flex-1 truncate font-tamil text-[11px] text-white/85">அன்பிற்குரியவர்களுக்கு எல்லாம் நன்மையாக நடக்கும்…</p>
        <span className="shrink-0 text-[9px] text-faint">Match main: off</span>
      </div>
    </div>
  )
}

function DesignPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <span className="text-[15px] font-semibold">Design</span>
        <span className="text-[10px] text-faint">Applies to the projector, not the panel</span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          <p className="text-[10px] uppercase tracking-[0.12em] text-faint">Typography</p>
          <Slider label="Font size" value={100} unit="%" />
          <Slider label="Line height" value={120} unit="%" />
          <div className="hidden sm:block">
            <Slider label="Max size" value={240} unit="px" />
          </div>
          <div className="depth relative flex h-8 items-center justify-between rounded-[8px] bg-white/[0.03] px-2.5 text-[11px]">
            <span className="text-muted">Letter case</span>
            <span className="text-faint">Normal ▾</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-[10px] uppercase tracking-[0.12em] text-faint">Colour</p>
          <div className="flex flex-col gap-1.5">
            {[
              { label: 'Verse', hex: '#FFFFFF' },
              { label: 'Reference', hex: '#B5CEA5' },
              { label: 'Secondary', hex: '#D6E4C9' },
            ].map((swatch) => (
              <div key={swatch.label} className="flex items-center gap-2 text-[11px]">
                <span className="depth relative size-5 shrink-0 rounded-[6px]" style={{ background: swatch.hex }} />
                <span className="text-muted">{swatch.label}</span>
                <span className="ml-auto font-mono text-[10px] text-faint">{swatch.hex}</span>
              </div>
            ))}
          </div>

          <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-faint">Background</p>
          <div className="flex gap-1.5">
            {[
              'linear-gradient(135deg,#2f3a2c,#101410)',
              'linear-gradient(135deg,#3b3630,#14110f)',
              'linear-gradient(135deg,#243038,#0e1114)',
              'repeating-conic-gradient(#2a2d2a 0% 25%, #1a1d1a 0% 50%)',
            ].map((bg, i) => (
              <span
                key={i}
                className={cx(
                  'depth relative h-9 flex-1 rounded-[8px]',
                  i === 0 && '[--depth-edge:rgb(181_206_165/0.6)]',
                )}
                style={{ background: bg, backgroundSize: i === 3 ? '8px 8px' : undefined }}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] uppercase tracking-[0.12em] text-faint">Highlight</span>
            {['Marker', 'Underline', 'Soft block', 'Text colour'].map((style, i) => (
              <span
                key={style}
                className={cx(
                  'rounded-[5px] px-1.5 py-0.5 text-[10px]',
                  i === 0 ? 'bg-accent/20 text-accent' : 'bg-white/[0.04] text-muted',
                )}
              >
                {style}
              </span>
            ))}
            <span className="ml-auto text-[10px] text-faint">Show highlight: on</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
        {['Outline 4px', 'Drop shadow', 'Vignette', 'Transparent stage'].map((chip, i) => (
          <span
            key={chip}
            className={cx(
              'depth relative rounded-[7px] px-2 py-1',
              i < 3 ? 'bg-accent/12 text-accent' : 'bg-white/[0.03] text-muted',
            )}
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  )
}

function Slider({ label, value, unit }: { label: string; value: number; unit: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-[10px]">
        <span className="text-muted">{label}</span>
        <span className="tabular-nums text-faint">
          {value}
          {unit}
        </span>
      </div>
      <div className="mt-1.5 h-1 rounded-full bg-white/[0.08]">
        <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(value, 100)}%` }} />
      </div>
    </div>
  )
}

const presetTabs = [
  { name: 'Inter, reference first', meta: 'English · Main', active: true },
  { name: 'Poppins + Tamil', meta: 'Bilingual · Main', active: false },
  { name: 'Tamil, reference first', meta: 'Tamil · Main', active: false },
  { name: 'STMZH lower third', meta: 'Tamil · Lower', active: false },
]

function PresetsPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">Presets</span>
          <span className="text-[11px] text-faint">24 built-in looks</span>
        </div>
        <div className="flex items-center gap-0.5 rounded-[7px] bg-white/[0.05] p-0.5 text-[10px]">
          <span className="rounded-[5px] bg-accent px-1.5 py-0.5 font-medium text-[#1b231c]">Main</span>
          <span className="rounded-[5px] px-1.5 py-0.5 text-muted">Lower</span>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
        {presetTabs.map((preset, i) => (
          <motion.div
            key={preset.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className={cx(
              'depth relative flex min-h-0 flex-col gap-1.5 rounded-[10px] p-2.5',
              preset.active ? 'bg-white/[0.06] [--depth-edge:rgb(181_206_165/0.6)]' : 'bg-white/[0.02]',
            )}
          >
            <div className="aspect-[4/3] rounded-[7px] bg-[radial-gradient(120%_100%_at_30%_0%,#33402f,#101410_65%)] px-2 py-1.5 shadow-[inset_0_0_20px_6px_rgb(0_0_0/0.45)]">
              <p className="text-[7px] uppercase tracking-[0.14em] text-accent">Psalm 23:1</p>
              <p className="mt-1 line-clamp-2 text-[8px] leading-snug text-white/90">The Lord is my shepherd; I shall not want.</p>
            </div>
            <p className="truncate text-[10px] text-fg">{preset.name}</p>
            <p className="truncate text-[9px] text-faint">{preset.meta}</p>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 text-[10px]">
        <span className="depth relative rounded-[7px] bg-accent px-2 py-1 font-medium text-[#1b231c]">Apply</span>
        <span className="depth relative rounded-[7px] px-2 py-1 text-muted">Save main look</span>
        <span className="depth relative rounded-[7px] px-2 py-1 text-muted">Save lower look</span>
        <span className="ml-auto text-faint">Applying keeps the current verse</span>
      </div>
    </div>
  )
}

const settingsGroups: { label: string; value: string; choices?: string[]; toggle?: boolean }[] = [
  { label: 'Theme', value: 'System', choices: ['Dark', 'Light', 'System'] },
  { label: 'Interface language', value: 'English', choices: ['English', 'தமிழ்', '日本語'] },
  { label: 'Auto present', value: 'On', toggle: true },
  { label: 'Book name language', value: 'Primary', choices: ['Primary', 'Secondary'] },
  { label: 'Tamil encoding', value: 'Unicode', choices: ['Unicode', 'STMZH'] },
]

function SettingsPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between border-b border-line pb-3">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-semibold">Settings</span>
          <span className="text-[11px] text-faint">Saved as you go</span>
        </div>
        <span className="text-[10px] text-faint">Three interface languages</span>
      </div>

      <ul className="flex min-h-0 flex-1 flex-col gap-1.5">
        {settingsGroups.map((group, i) => (
          <motion.li
            key={group.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="depth relative flex h-9 items-center gap-3 rounded-[9px] bg-white/[0.03] px-3 text-[11px]"
          >
            <span className="shrink-0 text-muted">{group.label}</span>
            {group.toggle ? (
              <span className="ml-auto flex items-center gap-2 text-faint">
                {group.value}
                <span className="relative h-4 w-7 rounded-full bg-accent/30">
                  <span className="absolute right-0.5 top-0.5 size-3 rounded-full bg-accent" />
                </span>
              </span>
            ) : (
              <span className="ml-auto flex items-center gap-0.5 text-faint">
                {group.choices?.map((choice) => (
                  <span
                    key={choice}
                    className={cx(
                      'rounded-[5px] px-1.5 py-0.5',
                      choice === group.value ? 'bg-accent/20 text-accent' : undefined,
                    )}
                  >
                    {choice}
                  </span>
                ))}
              </span>
            )}
          </motion.li>
        ))}
      </ul>

      <div className="depth relative flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[10px] bg-black/40 px-3 py-2 text-[10px] text-faint">
        <span className="text-muted">Noto Sans Tamil</span>
        <span>Size 112%</span>
        <span>Line height 1.00×</span>
        <span className="ml-auto">Reset</span>
      </div>
    </div>
  )
}
