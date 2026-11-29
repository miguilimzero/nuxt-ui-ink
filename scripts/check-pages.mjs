// Serves the built showcase in the Workers runtime and opens every page of the catalog, so a demo that no longer
// renders (a component Nuxt UI renamed, say) fails here and not in front of a visitor. Run after `pnpm build`.
import { spawn } from 'node:child_process'
import { readFileSync } from 'node:fs'

const port = 4399
const catalog = readFileSync(new URL('../playground/app/utils/catalog.ts', import.meta.url), 'utf8')
const slugs = [...catalog.matchAll(/^ {6}\{ slug: '([a-z-]+)'/gm)].map(match => match[1])
const paths = ['/', '/docs', '/customize', '/tokens', '/icons', '/components', ...slugs.map(slug => `/components/${slug}`)]

const server = spawn('npx', ['wrangler', 'dev', '--port', String(port)], { cwd: new URL('../playground/', import.meta.url), stdio: 'ignore', detached: true })
const stop = () => {
  try {
    process.kill(-server.pid)
  } catch {}
}

try {
  let up = false
  for (let attempt = 0; attempt < 60 && !up; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 1000))
    up = await fetch(`http://localhost:${port}/`).then(response => response.ok, () => false)
  }
  if (!up) {
    throw new Error('The showcase did not start')
  }

  const failed = []
  for (const path of paths) {
    const response = await fetch(`http://localhost:${port}${path}`)
    const html = await response.text()
    // A page that threw while rendering still answers, with Nuxt's error page inside
    if (response.status !== 200 || html.includes('data-error') || !html.includes('</html>')) {
      failed.push(`${path} (${response.status})`)
    }
  }
  if (failed.length) {
    throw new Error(`These pages did not render:\n  ${failed.join('\n  ')}`)
  }
  console.log(`${paths.length} pages render`)
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
} finally {
  stop()
}
