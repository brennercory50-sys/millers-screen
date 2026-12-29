import { NextResponse } from 'next/server'
import type { CompanyCamProject } from '@/lib/companycam'
import { getImageUrl } from '@/lib/companycam'
import { isApprovedProject, safePublicUrl } from '@/lib/public-projects'

const COMPANYCAM_API_BASE = 'https://api.companycam.com/v2'

export const dynamic = 'force-dynamic'
export const revalidate = 300

async function fetchWithAuth(endpoint: string): Promise<any> {
  const apiKey = process.env.COMPANYCAM_API_KEY
  if (!apiKey) throw new Error('CompanyCam API key not configured')

  const response = await fetch(`${COMPANYCAM_API_BASE}${endpoint}`, {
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
      return NextResponse.json(
        { error: 'CompanyCam API not configured', photos: [] },
        { status: 503 }
      )
    }

    // Fetch recent projects and filter to MegaView ones
    const allProjects: CompanyCamProject[] = await fetchWithAuth(
      '/projects?per_page=100&sort=updated_at+desc'
    )

    const megaviewProjects = allProjects.filter(p =>
      isApprovedProject(p,process.env.COMPANYCAM_PUBLIC_PROJECT_IDS) &&
      (p.name?.toLowerCase().includes('megaview') || p.name?.toLowerCase().includes('mega view'))
    )

    if (megaviewProjects.length === 0) {
      return NextResponse.json({ photos: [], projectCount: 0 })
    }

    // Only publish approved project cover images, never raw private photo feeds.
    const photos = megaviewProjects.map(project => ({id: project.id, url: safePublicUrl(getImageUrl(project.feature_image ?? [], 'web')), thumbnail_url: safePublicUrl(getImageUrl(project.feature_image ?? [], 'thumbnail')), title: 'MegaView enclosure example', project: {name: 'MegaView enclosure', city: ''}})).filter(p=>p.url)
    return NextResponse.json({
      photos,
      projectCount: megaviewProjects.length,
    })
  } catch (error) {
    console.error('MegaView feed unavailable')
    return NextResponse.json(
      { error: 'MegaView feed unavailable', photos: [] },
      { status: 500 }
    )
  }
}
