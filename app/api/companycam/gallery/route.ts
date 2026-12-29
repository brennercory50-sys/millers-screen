import { NextResponse } from 'next/server'
import type { CompanyCamProject } from '@/lib/companycam'
import { getImageUrl } from '@/lib/companycam'
import { isApprovedProject, safePublicUrl } from '@/lib/public-projects'

export const dynamic = 'force-dynamic'
export const revalidate = 300

export interface GalleryProject {
  id: string
  name: string
  city: string
  coverImageUrl: string
  thumbnailUrl: string
  publicUrl: string
  category: string
}

export interface GalleryApiResponse {
  categories: Record<string, GalleryProject[]>
}

const CATEGORY_KEYWORDS = [
  { category: 'Mansard',        keywords: ['mansard'] },
  { category: 'Dome',           keywords: ['dome'] },
  { category: 'Gable',          keywords: ['gable'] },
  { category: 'Hip',            keywords: ['hip'] },
  { category: 'Elite Room',     keywords: ['elite room', 'elite', 'screen room', 'screen-room', 'screened room', 'screen porch'] },
  { category: 'Under Existing', keywords: ['under existing', 'tie-in', 'tie in'] },
  { category: 'Flat',           keywords: ['flat', 'low profile', 'patio enclosure'] },
]

function classifyProject(name: string): string {
  const lower = name.toLowerCase()
  for (const { category, keywords } of CATEGORY_KEYWORDS) {
    if (keywords.some(kw => lower.includes(kw))) return category
  }
  return 'Other'
}

async function fetchWithAuth(endpoint: string): Promise<any> {
  const apiKey = process.env.COMPANYCAM_API_KEY
  if (!apiKey) throw new Error('CompanyCam API key not configured')

  const response = await fetch(`https://api.companycam.com/v2${endpoint}`, {
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    next: { revalidate: 300 },
  })

  if (!response.ok) {
    throw new Error(`CompanyCam API error: ${response.status}`)
  }

  return response.json()
}

export async function GET() {
  try {
    const apiKey = process.env.COMPANYCAM_API_KEY
    if (!apiKey) {
      return NextResponse.json({ categories: {} }, { status: 503 })
    }

    const rawProjects: CompanyCamProject[] = await fetchWithAuth(
      '/projects?per_page=100&sort=updated_at+desc'
    )

    const categories: Record<string, GalleryProject[]> = {}
    for (const p of rawProjects) {
      if (!isApprovedProject(p,process.env.COMPANYCAM_PUBLIC_PROJECT_IDS)) continue

      const coverImageUrl = safePublicUrl(getImageUrl(p.feature_image ?? [], 'web'))
      if (!coverImageUrl) continue

      const category = classifyProject(p.name)
      if (category === 'Other') continue

      if (!categories[category]) categories[category] = []

      categories[category].push({
        id: p.id,
        name: `${category} enclosure project`,
        city: '',
        coverImageUrl,
        thumbnailUrl: safePublicUrl(getImageUrl(p.feature_image ?? [], 'thumbnail')) || coverImageUrl,
        publicUrl: '/showcase',
        category,
      })
    }

    return NextResponse.json({ categories })
  } catch (error) {
    console.error('CompanyCam gallery unavailable')
    return NextResponse.json({ categories: {} }, { status: 500 })
  }
}
