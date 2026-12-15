import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const origin = 'https://www.kairoscollective.media'
const studio = {
  path: '/',
  title: 'Kairos Collective | Lubbock Photographer &amp; Videographer',
  description:
    'Photography and video in Lubbock, Texas. Explore wedding films, business content packages, portraits and live music by Kairos Collective.',
  image: 'studio-share-v1.jpg',
  alt: 'Kairos Collective photo and film. A guitarist and singer perform under blue and magenta lights.',
}
const weddings = {
  path: '/weddings',
  title: 'Wedding Films | Kairos Collective • Lubbock, TX',
  description:
    'Watch wedding films by Kairos Collective, compare wedding collections and check availability for your date.',
  image: 'weddings-share-v1.jpg',
  alt: 'Kairos Collective wedding films. Newlyweds touch foreheads in warm sunlight.',
}

function metadata({ path, title, description, image, alt }) {
  const url = origin + path
  const photo = origin + '/' + image
  return `<title>${title}</title>
    <link rel="canonical" href="${url}" />
    <meta name="description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Kairos Collective" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:image" content="${photo}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${alt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${photo}" />
    <meta name="twitter:image:alt" content="${alt}" />`
}

// Share crawlers read HTML before React runs. Both pages use the same app bundle.
function pageMetadata() {
  let weddingHtml
  return {
    name: 'kairos-page-metadata',
    transformIndexHtml(html, ctx) {
      const render = (page) =>
        html.replace('<!-- page-metadata -->', metadata(page))
      if (ctx.server) {
        const path = ctx.originalUrl?.split('?')[0].replace(/\/$/, '')
        return render(path === '/weddings' ? weddings : studio)
      }
      weddingHtml = render(weddings)
      return render(studio)
    },
    async writeBundle({ dir }) {
      if (weddingHtml) await writeFile(join(dir, 'weddings.html'), weddingHtml)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), pageMetadata()],
})
