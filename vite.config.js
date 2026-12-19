import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { projects } from './src/data/projects'

const SITE = 'https://www.artesran.com'

// Chat apps build link previews from the HTML the server sends, without running the app, so every address
// would show the site-wide preview from index.html. For each project with a `preview`, this writes
// dist/projects/<slug>.html: a copy of index.html with that project's preview tags, which Cloudflare
// serves for /projects/<slug>. The app itself loads and works the same.
function projectPreviews() {
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const setMeta = (html, property, value) => {
    const tag = new RegExp(`(<meta property="${property}" content=")[^"]*(")`)
    if (!tag.test(html)) throw new Error(`index.html has no ${property} tag`)
    return html.replace(tag, `$1${escape(value)}$2`)
  }
  let outDir
  return {
    name: 'project-previews',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const index = readFileSync(`${outDir}/index.html`, 'utf8')
      mkdirSync(`${outDir}/projects`, { recursive: true })
      for (const project of projects.filter((p) => p.preview)) {
        const { title, description, image } = project.preview
        let html = index
        html = setMeta(html, 'og:title', title)
        html = setMeta(html, 'og:description', description)
        html = setMeta(html, 'og:image', image)
        html = setMeta(html, 'og:url', `${SITE}/projects/${project.slug}`)
        // The site-wide image's size doesn't apply to this one; apps read the size from the image instead.
        html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
        writeFileSync(`${outDir}/projects/${project.slug}.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPreviews()],
})
