// All copy lives here so the page can be re-themed for a product without
// touching layout. Sections read from this file; remove a section by deleting
// it from App.tsx.

const repo = 'https://github.com/anishgm07/LiveVerse'
const releases = 'https://github.com/anishgm07/LiveVerse/releases/latest'

export const brand = {
  name: 'VerseLive',
  tagline: 'Scripture on screen in one keystroke',
}

export const nav = {
  links: [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how' },
    { label: 'Presets', href: '#presets' },
    { label: 'Languages', href: '#languages' },
    { label: 'FAQ', href: '#faq' },
  ],
  signIn: { label: 'GitHub', href: repo },
  cta: { label: 'Download', href: '#download' },
}

export const hero = {
  badge: 'v1.0.0 · Windows 10 and 11',
  title: ['Scripture on screen', 'in one keystroke'],
  highlight: 'one keystroke',
  description:
    'A Windows app for bilingual services. Type a reference and it is on the projector — English, Tamil and Japanese, a full-screen Main or a separate Lower bar, twenty-four looks to start from, and nothing to set up but the app itself.',
  primary: { label: 'Download for Windows', href: releases },
  secondary: { label: 'See how it works', href: '#how' },
  footnote: 'No account. No fonts to install. Works offline.',
}

// Not customers — what the app already works with. The strip says so.
export const compatible = {
  title: 'Works with what the desk already has',
  items: [
    { label: 'Windows 10 & 11', icon: 'monitor' },
    { label: 'OBS Studio', icon: 'video' },
    { label: 'vMix', icon: 'monitor-play' },
    { label: 'Any HDMI projector', icon: 'projector' },
    { label: 'English', icon: 'type' },
    { label: 'தமிழ்', icon: 'languages' },
    { label: '日本語', icon: 'type' },
    { label: 'Runs offline', icon: 'wifi-off' },
    { label: 'No admin rights', icon: 'shield-check' },
  ],
}

export const features = {
  eyebrow: 'Built for the operator',
  title: 'Everything you need in the thirty seconds before service',
  description:
    'No plugins, no cloud account, no separate font install. Three Bibles, twenty-four built-in looks, the Tamil fonts, the backgrounds, the queue and the highlighter all live on the presentation PC.',
  items: [
    {
      key: 'lookup',
      title: 'Type it. It’s up.',
      description:
        'Paste John 3:16 (KJV) from your notes, or type jn 3 16 or Gen 5 l — three letters of a book name are enough.',
      span: 2,
    },
    {
      key: 'queue',
      title: 'Build the service in advance',
      description:
        'Queue verses in advance, arrow through them live, undo a clear.',
      span: 1,
    },
    {
      key: 'languages',
      title: 'Two Bibles, three languages',
      description:
        'Two translations at once, and the interface in English, Tamil or Japanese.',
      span: 1,
    },
    {
      key: 'lower',
      title: 'Full screen, or a lower third',
      description:
        'Send Main to the projector and a separately styled Lower bar to a second screen or the stream.',
      span: 2,
    },
    {
      key: 'screens',
      title: 'Every screen, mapped',
      description:
        'Drag the display map to match the desk, Identify Monitors, then give any screen Main or Lower, with a Cut or a Fade.',
      span: 2,
    },
    {
      key: 'stage',
      title: 'Legible on any screen',
      description:
        'Ink-fitted text, an eight-direction outline, and backgrounds you can blur.',
      span: 1,
    },
    {
      key: 'presets',
      title: 'Twenty-four looks, or yours',
      description:
        'Twenty-four looks on Psalm 23:1 — save your own, undo an apply.',
      span: 1,
    },
    {
      key: 'highlights',
      title: 'Mark the words that matter',
      description:
        'Drag the brush across a verse — marker, underline, soft block or text colour — and the marks follow it to the screen.',
      span: 2,
    },
    {
      key: 'settings',
      title: 'Set once, then forget it',
      description:
        'Theme, interface language, auto present, transitions and per-language fonts, with 120 Senthamizh faces.',
      span: 3,
    },
  ],
}

export const steps = {
  eyebrow: 'How it works',
  title: 'Ready before the first song',
  items: [
    {
      title: 'Connect the projector',
      description: 'Plug in over HDMI, DisplayPort or USB-C, then set Windows to Extend these displays — not Duplicate.',
    },
    {
      title: 'Give each screen a job',
      description:
        'Open Output and assign Main or Lower to every detected screen. Identify Monitors flashes a number on each one if you are unsure which is which.',
    },
    {
      title: 'Pick a look, then present',
      description:
        'Choose a Main look in Presets, or keep the default. Press P, type a reference, press Enter. C blanks the screen and brings it straight back.',
    },
  ],
}

export const showcase = {
  eyebrow: 'Inside the app',
  title: 'One window for the whole service',
  tabs: [
    {
      key: 'verses',
      title: 'Verses',
      description:
        'Type a reference, or click any verse in the chapter to project it.'
    },
    {
      key: 'queue',
      title: 'Queue',
      description:
        'A prepared playlist with the active slide marked, plus Recent.'
    },
    {
      key: 'visuals',
      title: 'Visuals',
      description:
        'Drag the screen map, identify a monitor, then pick Cut or Fade.'
    },
    {
      key: 'output',
      title: 'Output',
      description:
        'Main or Lower for each screen, remembered for the next launch.'
    },
    {
      key: 'design',
      title: 'Design',
      description:
        'Type, colour, background and highlights for Main and Lower, sized per output.'
    },
    {
      key: 'presets',
      title: 'Presets',
      description:
        'Built-in and saved looks on Psalm 23:1. Apply, save, undo.'
    },
    {
      key: 'settings',
      title: 'Settings',
      description:
        'Theme, interface language, auto present, book-name language, fonts.'
    },
  ],
}

export const metrics: { value: number; label: string; decimals?: number; suffix?: string }[] = [
  { value: 31102, label: 'Verses in the English and Tamil Bibles' },
  { value: 24, label: 'Built-in preset looks' },
  { value: 120, label: 'Senthamizh fonts embedded' },
  { value: 0, label: 'Fonts to install on the presentation PC' },
]

export const faq = {
  title: 'Questions, answered',
  items: [
    {
      q: 'Does it need an internet connection?',
      a: 'No. The English, Tamil and Japanese Bibles, the Tamil fonts, the preset looks and the backgrounds all ship inside the installer, so the presentation PC can stay offline. The only network feature is an optional update check.',
    },
    {
      q: 'Which versions of Windows?',
      a: 'Windows 10 and 11, 64-bit. The installer is per-user, so it does not ask for administrator rights and installs to %LOCALAPPDATA%\\Programs\\LiveVerse.',
    },
    {
      q: 'What is the Lower output?',
      a: 'A second surface for the stream: a lower-third bar over transparent or live video, while Main keeps the full screen.',
    },
    {
      q: 'How does the Tamil support work?',
      a:         'Tamil is a first-class text mode. Unicode Tamil uses the bundled Noto Sans Tamil. Legacy Senthamizh mode converts Unicode on the fly and lets you pick from 120 embedded faces, naming the missing glyph in the status bar if a face cannot render a character. Each output keeps its own verse and reference font, size and line height; tick Match main on the Lower bar to follow Main typography.',
    },
    {
      q: 'Is Japanese a full Bible?',
      a: 'Yes. A complete public-domain Japanese Bible ships alongside English and Tamil, with its own verse and reference font controls. References also accept Japanese book names.',
    },
    {
      q: 'Can I save my own look?',
      a: 'Yes. Presets previews the built-in looks on Psalm 23:1, and Save main look or Save lower look stores the active output under a name — saving the same name again updates it. Applying a look keeps your current verse and reading choices, and the toast can undo the apply.',
    },
    {
      q: 'Can I highlight part of a verse?',
      a: 'Yes. Arm the highlight brush with H, or mark words directly in the live preview, then choose Marker, Underline, Soft block or Text color and set the colour. Marks follow the verse into the preview, the projector, the queue and Recent; R clears the current chapter, and each output can hide them with Show highlight.',
    },
    {
      q: 'Is the interface available in Tamil and Japanese?',
      a: 'Yes. First-launch setup asks for a primary Bible language, an optional secondary one and the interface language — English, Tamil or Japanese. The interface can be changed later in Settings without touching the Bibles, and it is saved separately.',
    },
    {
      q: 'Why does the Lower bar have its own type settings?',
      a: 'A lower third sits over live video, so it is sized and styled for the stream rather than for the room: its own background, alignment, font size, line height and largest size. Tick Match main and the bar follows Main typography instead.',
    },
    {
      q: 'Will a long verse overflow the screen?',
      a: 'No. Text is scaled by ink height across the whole line, so a short verse and a long one keep the same apparent weight and stay inside the frame. You can also cap the largest size, separately for Main, its secondary text and Lower.',
    },
    {
      q: 'Can I show a passage like John 3:16–18?',
      a: 'A range currently projects its first verse. For a passage, queue each verse and step through them with the arrow keys — showing a whole range on one slide is on the roadmap.',
    },
    {
      q: 'Does it run on a Mac?',
      a: 'Not yet. The codebase is cross-platform, but Windows is the tested, supported target and the only build that ships today.',
    },
  ],
}

export const download = {
  eyebrow: 'Download',
  title: 'Install it before the service, not during it',
  description:
    'One installer with the English, Tamil and Japanese text, the Tamil fonts, the twenty-four preset looks and the backgrounds already inside. No account, no add-ons, nothing else to fetch.',
  meta: ['Windows 10 and 11 · 64-bit', 'Version 1.0.0', 'About 60 MB'],
  note: 'Installs per-user to %LOCALAPPDATA%\\Programs\\LiveVerse, so no administrator rights are needed.',
  primary: { label: 'Download for Windows', href: releases },
  secondary: { label: 'Read the FAQ', href: '#faq' },
}

export const footer = {
  blurb:
    'Scripture projection for bilingual and trilingual services, built for the operator standing at the desk on Sunday morning.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '#features' },
        { label: 'How it works', href: '#how' },
        { label: 'Presets', href: '#presets' },
        { label: 'Download', href: '#download' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'FAQ', href: '#faq' },
        { label: 'Operator guide', href: `${repo}/blob/main/docs/USER-GUIDE.md` },
        { label: 'Release notes', href: `${repo}/releases` },
      ],
    },
    {
      title: 'Project',
      links: [
        { label: 'Source code', href: repo },
        { label: 'Report an issue', href: `${repo}/issues/new` },
      ],
    },
  ],
  github: repo,
  legal: `© ${new Date().getFullYear()} Devsigner · VerseLive 1.0.0`,
}
