import { NextResponse } from 'next/server'
import type { CompanyCamProject, ProjectCard, JobLocation } from '@/lib/companycam'
import { getImageUrl } from '@/lib/companycam'
import { isApprovedProject, boundedInteger, safePublicUrl } from '@/lib/public-projects'

const COMPANYCAM_API_BASE = 'https://api.companycam.com/v2'

export const dynamic = 'force-dynamic'
export const revalidate = 60

async function fetchWithAuth(endpoint: string): Promise<any> {
  const apiKey = process.env.COMPANYCAM_API_KEY
  if (!apiKey) {
    throw new Error('CompanyCam API key not configured')
  }

  const response = await fetch(`${COMPANYCAM_API_BASE}${endpoint}`, {
    signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`CompanyCam API error: ${response.status}`)
  }

  return response.json()
}

export async function GET(request: Request) {
  try {
    const apiKey = process.env.COMPANYCAM_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: 'CompanyCam API not configured. Add COMPANYCAM_API_KEY to environment.' },
        { status: 503 }
      )
    }

    const { searchParams } = new URL(request.url)
    const page = boundedInteger(searchParams.get('page'),1,100)
    const perPage = boundedInteger(searchParams.get('per_page'),50,100)

    // CompanyCam returns a flat array of projects, NOT { projects: [...] }
    const rawProjects: CompanyCamProject[] = await fetchWithAuth(
      `/projects?per_page=${perPage}&page=${page}&sort=updated_at+desc`
    )

    console.log(`[CompanyCam] Fetched ${rawProjects.length} projects (page ${page})`)

    // Filter to active, non-archived projects
    const activeProjects = rawProjects.filter(p => isApprovedProject(p,process.env.COMPANYCAM_PUBLIC_PROJECT_IDS) && Boolean(safePublicUrl(getImageUrl(p.feature_image ?? [],'web'))))

    const projects: ProjectCard[] = activeProjects.map((p) => ({
      id: p.id,
      name: 'Approved enclosure project',
      address: '',
      city: '',
      state: '',
      coverImageUrl: safePublicUrl(getImageUrl(p.feature_image ?? [], 'web')),
      thumbnailUrl: safePublicUrl(getImageUrl(p.feature_image ?? [], 'thumbnail')),
      latitude: 0,
      longitude: 0,
      photoCount: p.photo_count ?? 0,
      createdAt: p.created_at,
      updatedAt: p.updated_at,
      creatorName: '',
      publicUrl: '/showcase',
      status: p.archived ? 'archived' as const : 'active' as const,
    }))

    const locations: JobLocation[] = projects
      .filter(p => p.latitude && p.longitude)
      .map(p => ({
        id: p.id,
        projectName: p.name,
        address: p.address,
        latitude: p.latitude,
        longitude: p.longitude,
        coverImageUrl: p.coverImageUrl,
        updatedAt: p.updatedAt,
      }))

    return NextResponse.json({
      projects,
      locations,
      pagination: {
        page,
        perPage,
        count: projects.length,
        hasMore: rawProjects.length === perPage,
      },
    })
  } catch (error) {
    console.error('CompanyCam project feed unavailable')
    return NextResponse.json(
      { error: 'Project feed unavailable' },
      { status: 500 }
    )
  }
}
