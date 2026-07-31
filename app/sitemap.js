import { siteConfig } from '../config/site'

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_BASE_URL || 'https://shivalirestaurant.in'
  const routes = ['', '/menu', '/gallery', '/contact']
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: r === '' ? 1 : 0.8,
  }))
}
