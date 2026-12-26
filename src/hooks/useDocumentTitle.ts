import { useEffect } from 'react'

const SITE_URL = 'https://floristeriarossi.com'

interface PageMetaOptions {
  description?: string
  canonicalPath?: string
}

function setMetaContent(selector: string, content: string): void {
  const el = document.querySelector(selector)
  if (el) {
    el.setAttribute('content', content)
  }
}

export function useDocumentTitle(title: string, options?: PageMetaOptions): void {
  const description = options?.description
  const canonicalPath = options?.canonicalPath

  useEffect(() => {
    const previousTitle = document.title
    document.title = title

    setMetaContent('meta[property="og:title"]', title)
    setMetaContent('meta[name="twitter:title"]', title)

    if (description) {
      setMetaContent('meta[name="description"]', description)
      setMetaContent('meta[property="og:description"]', description)
      setMetaContent('meta[name="twitter:description"]', description)
    }

    if (canonicalPath) {
      const canonicalUrl = `${SITE_URL}${canonicalPath}`
      const canonicalLink = document.querySelector('link[rel="canonical"]')
      if (canonicalLink) {
        canonicalLink.setAttribute('href', canonicalUrl)
      }
      setMetaContent('meta[property="og:url"]', canonicalUrl)
    }

    return () => {
      document.title = previousTitle
    }
  }, [title, description, canonicalPath])
}
