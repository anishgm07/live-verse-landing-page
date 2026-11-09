// All copy lives here so the page can be re-themed for a product without
// touching layout. Sections read from this file; remove a section by deleting
// it from App.tsx.

const repo = 'https://github.com/anishgm07/LiveVerse'
const releases = 'https://github.com/anishgm07/LiveVerse/releases/latest'

export const brand = {
  name: 'LiveVerse',
  tagline: 'Scripture on screen in one keystroke',
}

export const nav = {
  links: [
    { label: 'Features', href: '#features' },
    { label: 'How it works', href: '#how' },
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
    'A Windows app for bilingual services. Type a reference and it is on the projector — English, Tamil and Japanese, a full-screen verse or a lower third, with nothing to set up but the app itself.',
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
    'No plugins, no cloud account, no separate font install. Three Bibles, the Tamil fonts, the backgrounds and the queue all live on the presentation PC.',
  items: [
    {
      key: 'lookup',
      title: 'Type it. It’s up.',
      description:
        'John 3:16, jn 3 16, ヨハネ 3:16 — references resolve in English, Tamil or Japanese, and the verse lands on the projector with no network hop in between.',
      span: 2,
    },
    {
      key: 'queue',
      title: 'Build the service in advance',
      description:
        'Queue verses before the meeting and step through them live with the arrow keys. Recent keeps every verse already shown, and an accidental Clear can be undone.',
      span: 1,
    },
    {
      key: 'languages',
      title: 'Three languages, one install',
      description:
        'English, Tamil and Japanese ship inside the app. Tamil projects as Unicode or through 120 embedded Senthamizh faces, with nothing to add to the church PC.',
      span: 1,
    },
    {
      key: 'lower',
      title: 'Full screen, or a lower third',
      description:
        'Send Main to the projector and a separately styled Lower bar to a second screen or the stream — its own background, alignment and type size, following Main only while Match main is ticked.',
      span: 2,
    },
    {
      key: 'screens',
      title: 'Every screen, mapped',
      description:
        'Drag the display map to match the desk, flash a number on each output with Identify Monitors, then give any screen Main or Lower. The app reopens on the same projector.',
      span: 2,
    },
    {
      key: 'stage',
      title: 'Legible on any screen',
      description:
        'Ink-normalised auto-fit, an eight-direction outline and a background library you can blur, dim and vignette — or drop out entirely for OBS.',
      span: 1,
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
      title: 'Type and present',
      description:
        'Press P, type a reference, press Enter. C blanks the screen and brings it straight back, and Page Up and Page Down walk the chapter.',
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
        'The current chapter laid out verse by verse. Click a line to project it, right-click to queue it, and turn chapters with Page Up and Page Down.',
    },
    {
      key: 'queue',
      title: 'Queue',
      description:
        'A prepared playlist with the active slide marked, plus Recent — everything already shown. Reorder, remove, or step forward and back while it is live.',
    },
    {
      key: 'output',
      title: 'Output',
      description:
        'Every detected screen, with Main or Lower assigned to it. Drag the tiles to arrange the map and keep the projector on the right output.',
    },
    {
      key: 'design',
      title: 'Design',
      description:
        'Type, colour, outline, shadow and background — sized independently for Main and Lower, with a preview that matches the projector exactly.',
    },
  ],
}

export const metrics: { value: number; label: string; decimals?: number; suffix?: string }[] = [
  { value: 31102, label: 'Verses in each bundled Bible' },
  { value: 120, label: 'Senthamizh fonts embedded' },
  { value: 3, label: 'Languages: English, Tamil, Japanese' },
  { value: 0, label: 'Fonts to install on the presentation PC' },
]

export const faq = {
  title: 'Questions, answered',
  items: [
    {
      q: 'Does it need an internet connection?',
      a: 'No. The English, Tamil and Japanese Bibles, the Tamil fonts and the backgrounds all ship inside the installer, so the presentation PC can stay offline. The only network feature is an optional update check.',
    },
    {
      q: 'Which versions of Windows?',
      a: 'Windows 10 and 11, 64-bit. The installer is per-user, so it does not ask for administrator rights and installs to %LOCALAPPDATA%\\Programs\\LiveVerse.',
    },
    {
      q: 'What is the Lower output?',
      a: 'A second surface you style separately: a lower-third bar over transparent or live video for the stream, while Main keeps the full screen. It has its own background, alignment and type size, and follows Main’s type only while Match main is ticked.',
    },
    {
      q: 'How does the Tamil support work?',
      a: 'Tamil is a first-class text mode. Unicode Tamil uses the bundled Noto Sans Tamil. Legacy Senthamizh mode converts Unicode on the fly and lets you pick from 120 embedded faces, naming the missing glyph in the status bar if a face cannot render a character.',
    },
    {
      q: 'Is Japanese a full Bible?',
      a: 'Yes. A complete public-domain Japanese Bible ships alongside English and Tamil, with its own verse and reference font controls. References also accept Japanese book names.',
    },
    {
      q: 'Will a long verse overflow the screen?',
      a: 'No. Text is scaled by ink height across the whole line, so a short verse and a long one keep the same apparent weight and stay inside the frame. You can also cap the maximum size.',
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
    'One installer with the English, Tamil and Japanese text, the Tamil fonts and the backgrounds already inside. No account, no add-ons, nothing else to fetch.',
  meta: ['Windows 10 and 11 · 64-bit', 'Version 1.0.0', 'About 45 MB'],
  note: 'Installs per-user, so no administrator rights are needed.',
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
  legal: `© ${new Date().getFullYear()} Devsigner · LiveVerse 1.0.0`,
}
