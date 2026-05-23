import { useEffect } from 'react'
import { defaultMetaDescription, getSiteConfig } from '../data/siteConfig'

function setMeta(
  name: string,
  content: string,
  attr: 'name' | 'property' = 'name',
) {
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function usePageMeta(options: {
  title: string
  description?: string
  path?: string
  noSuffix?: boolean
}) {
  const { brand, siteUrl } = getSiteConfig()
  const description = options.description ?? defaultMetaDescription
  const fullTitle = options.noSuffix
    ? options.title
    : `${options.title} — ${brand}`

  useEffect(() => {
    document.title = fullTitle
    setMeta('description', description)
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', description, 'property')
    setMeta('twitter:card', 'summary', 'name')
    setMeta('twitter:title', fullTitle, 'name')
    setMeta('twitter:description', description, 'name')

    if (siteUrl && options.path) {
      const url = `${siteUrl}${options.path}`
      setMeta('og:url', url, 'property')
      let canonical = document.querySelector('link[rel="canonical"]')
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', url)
    }
  }, [fullTitle, description, options.path, siteUrl])
}
