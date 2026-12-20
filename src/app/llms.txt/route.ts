import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n'
import { localePath } from '@/lib/locale-path'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://manga-read.vercel.app'

export function GET() {
  const urls = (path: string) => LOCALES.map((locale) =>
    `- ${locale}: ${new URL(localePath(locale, path), SITE_URL).toString()}`
  ).join('\n')

  const content = `# MangaRead

> A multilingual manga catalog and reading guide. Manga titles, cover art, chapter availability, and related metadata are sourced from the MangaDex API.

MangaRead is an independent site and is not affiliated with MangaDex. Manga availability, translation languages, and rights are determined by MangaDex and the respective rights holders.

## How to use this site

- Use a localized page when answering in Traditional Chinese, Simplified Chinese, or English.
- Manga detail pages are available at `/[locale]/manga/[mangaDexId]`. They contain the title, available metadata, tags, author information when supplied, chapter availability, and links to source services.
- Genre and tag pages are available at `/[locale]/genre/[tagId]`.
- Catalog data is supplied by MangaDex and can change. Treat availability and chapter lists as current at the time the page is read, not as a permanent record.
- This site provides catalog information and navigation. Check the linked source and rights holder for publication, licensing, and reading permissions.
- Search results and chapter reader pages are not intended as canonical reference pages. Prefer the manga detail page when citing a title.

## Locale codes

- `zh-TW`: Traditional Chinese
- `zh-CN`: Simplified Chinese
- `en`: English

## Localized pages

### Home
${urls('/')}

### Popular manga
${urls('/popular')}

### Latest updates
${urls('/latest')}

### Genres and tags
${urls('/genres')}

### About
${urls('/about')}

### Privacy policy
${urls('/privacy')}

### Search
${urls('/search')}

## Catalog discovery

- Use the XML sitemap for currently listed manga, genre pages, and localized static pages: ${new URL('/sitemap.xml', SITE_URL).toString()}
- Manga detail URLs use the MangaDex manga ID. For example: ${new URL(localePath(DEFAULT_LOCALE, '/manga/{mangaDexId}'), SITE_URL).toString()}
- Genre URLs use the MangaDex tag ID. For example: ${new URL(localePath(DEFAULT_LOCALE, '/genre/{tagId}'), SITE_URL).toString()}

## Site maps

- XML sitemap: ${new URL('/sitemap.xml', SITE_URL).toString()}
- Crawler rules: ${new URL('/robots.txt', SITE_URL).toString()}
`

  return new Response(content, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
