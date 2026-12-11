/**
 * Canonical origin and name, shared by metadata, robots.txt and the sitemap.
 * Override with NEXT_PUBLIC_SITE_URL (e.g. for a custom domain); no trailing slash.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://bible-old-and-new-testament.vercel.app'
).replace(/\/+$/, '')

export const SITE_NAME = 'Holy Bible Reader'
