import { useEffect } from 'react'

export const SITE_URL = 'https://depox.in'
export const DEFAULT_DESCRIPTION =
  'DepoX Studio is a Kerala-based branding and web design studio creating memorable identities, high-performance websites and digital experiences.'

type JsonLd = Record<string, unknown> | Record<string, unknown>[]

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element!.setAttribute(key, value))
}

function upsertLink(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLLinkElement>(selector)
  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }
  Object.entries(attributes).forEach(([key, value]) => element!.setAttribute(key, value))
}

/** Keeps crawl, canonical, social and structured metadata synchronized with the active SPA route. */
export function usePageMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  path,
  image = '/og.png',
  imageAlt = 'DepoX Studio — branding and web design studio',
  type = 'website',
  noindex = false,
  jsonLd,
}: {
  title: string
  description?: string
  path: string
  image?: string
  imageAlt?: string
  type?: 'website' | 'article'
  noindex?: boolean
  jsonLd?: JsonLd
}) {
  useEffect(() => {
    const normalizedPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`
    const url = `${SITE_URL}${normalizedPath}`
    const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`
    const robots = noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'

    document.title = title
    document.documentElement.lang = 'en-IN'
    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: robots })
    upsertMeta('meta[name="googlebot"]', { name: 'googlebot', content: robots })
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: url })

    const socialTags: Array<[string, string, string]> = [
      ['property', 'og:type', type], ['property', 'og:url', url], ['property', 'og:title', title],
      ['property', 'og:description', description], ['property', 'og:image', imageUrl],
      ['property', 'og:image:alt', imageAlt], ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', title], ['name', 'twitter:description', description],
      ['name', 'twitter:image', imageUrl], ['name', 'twitter:image:alt', imageAlt],
    ]
    socialTags.forEach(([attribute, key, content]) =>
      upsertMeta(`meta[${attribute}="${key}"]`, { [attribute]: key, content }),
    )

    const scriptId = 'page-structured-data'
    document.getElementById(scriptId)?.remove()
    if (jsonLd && !noindex) {
      const script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      script.text = JSON.stringify(jsonLd).replace(/</g, '\\u003c')
      document.head.appendChild(script)
    }
    return () => document.getElementById(scriptId)?.remove()
  }, [title, description, path, image, imageAlt, type, noindex, jsonLd])
}
