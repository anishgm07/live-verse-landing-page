// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
import { readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

clean(fileURLToPath(new URL('../dist', import.meta.url)))

// Vite's HTML build treats <link rel="canonical" href="/"> as a local asset
// and tries to read the project root, so add the self-referential canonical
// here instead. A relative URL resolves to whichever origin serves the page.
const indexHtml = fileURLToPath(new URL('../dist/client/index.html', import.meta.url))
const html = readFileSync(indexHtml, 'utf8')
if (!html.includes('rel="canonical"')) {
  writeFileSync(indexHtml, html.replace('</head>', '    <link rel="canonical" href="/" />\n  </head>'))
}
