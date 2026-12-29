import type { CompanyCamProject } from './companycam'

// Public flag alone is not approval for republication.
export function isApprovedProject(project: CompanyCamProject, approvedIds: string | undefined): boolean {
  const ids = new Set((approvedIds ?? '').split(',').map(id=>id.trim()).filter(Boolean))
  return project.public === true && project.status === 'active' && !project.archived && ids.has(String(project.id))
}
export function boundedInteger(value: string | null, fallback: number, max: number): number {
  if (value === null || !/^\d+$/.test(value)) return fallback
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) ? Math.max(1, Math.min(max,parsed)) : fallback
}
export function safePublicUrl(value: string | undefined): string {
  try { const url = new URL(value ?? ''); return url.protocol === 'https:' ? url.href : '' } catch { return '' }
}
