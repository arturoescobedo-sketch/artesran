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
  const replace = (html, tag, value, what) => {
    if (!tag.test(html)) throw new Error(`index.html has no ${what}`)
    return html.replace(tag, `$1${escape(value)}$2`)
  }
  const setMeta = (html, property, value) =>
    replace(html, new RegExp(`(<meta property="${property}" content=")[^"]*(")`), value, `${property} tag`)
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
        const { title, description, image, width, height } = project.preview
        let html = index
        html = replace(html, /(<title>)[^<]*(<\/title>)/, `${title} | ARTESRAN`, '<title>')
        html = replace(html, /(<meta name="description" content=")[^"]*(")/, description, 'description tag')
        html = setMeta(html, 'og:title', title)
        html = setMeta(html, 'og:description', description)
        html = setMeta(html, 'og:image', image)
        html = setMeta(html, 'og:url', `${SITE}/projects/${project.slug}`)
        if (width && height) {
          html = setMeta(html, 'og:image:width', String(width))
          html = setMeta(html, 'og:image:height', String(height))
        } else {
          // The site-wide image's size doesn't apply to this one; apps read the size from the image instead.
          html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
        }
        writeFileSync(`${outDir}/projects/${project.slug}.html`, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), projectPreviews()],
})
