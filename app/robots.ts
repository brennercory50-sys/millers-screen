import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_PREVIEW_MODE === 'true') return {rules:{userAgent:'*',disallow:'/'}}
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/', '/_next/'],
    },
    sitemap: 'https://millersscreen.com/sitemap.xml',
  }
}
