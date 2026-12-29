import { NextResponse } from 'next/server'
import { getSupabase } from '@/lib/supabase'
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limit'
import { validateLeadRequest, type LeadFormData } from '@/lib/validations'
import { scoreLead } from '@/lib/lead-scoring'

export const dynamic = 'force-dynamic'

const RATE_LIMIT_WINDOW = 60 * 1000 // 1 minute
const RATE_LIMIT_MAX = 5 // 5 requests per minute per IP

export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_PREVIEW_MODE === 'true') return NextResponse.json({ success:false, message:'Preview only. Please contact Miller’s directly.' },{status:503})
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] 
    ?? request.headers.get('x-real-ip') 
    ?? 'unknown'
  
  const rateLimitResult = checkRateLimit(ip, {
    windowMs: RATE_LIMIT_WINDOW,
    maxRequests: RATE_LIMIT_MAX,
  })
  
  if (!rateLimitResult.success) {
    return NextResponse.json(
      { success: false, message: 'Too many requests. Please try again later.' },
      { 
        status: 429,
        headers: getRateLimitHeaders(rateLimitResult),
      }
    )
  }

  try {
    let data: unknown
    try { data = await request.json() } catch { return NextResponse.json({ success:false, message:'Invalid request data' },{status:400}) }

    const validation = validateLeadRequest(data)
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: validation.error },
        { status: 400 }
      )
    }

    const { fullName, phone, email, projectType, city, message, source, utm, timeline, budget } = validation.data as LeadFormData

    const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

    const utmEntries = utm ? Object.entries(utm).filter(([, v]) => v) : []
    const utmDisplay = utmEntries.length > 0
      ? utmEntries.map(([k, v]) => `${esc(k)}: ${esc(String(v))}`).join(' · ')
      : 'Direct / organic'

    const leadScore = scoreLead({ projectType, timeline, budget, message, city })
    const scoreColor = leadScore.score === 'HOT' ? '#ef4444' : leadScore.score === 'WARM' ? '#f59e0b' : '#6b7280'

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      console.error('Supabase not configured')
      return NextResponse.json(
        { success: false, message: 'Database not configured' },
        { status: 503 }
      )
    }

    const supabaseClient = getSupabase()
    if (!supabaseClient) {
      return NextResponse.json(
        { success: false, message: 'Database not configured' },
        { status: 503 }
      )
    }

    const { data: lead, error } = await supabaseClient
      .from('leads')
      .insert({
        full_name: fullName ?? '',
        phone: phone ?? '',
        email: email ?? '',
        project_type: projectType ?? '',
        city: city ?? null,
        message: message ?? null,
      })
      .select()
      .single()

    if (error) {
      console.error('Lead database insert failed')
      return NextResponse.json(
        { success: false, message: 'Failed to save lead' },
        { status: 500 }
      )
    }

    const appUrl = process.env.NEXT_PUBLIC_SITE_URL ?? ''
    let hostname = 'millersscreen.com'
    try { if (appUrl) hostname = new URL(appUrl).hostname } catch { /* durable lead has already been saved */ }

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0B0D10; color: #E9EEF5; padding: 20px;">
        <div style="background: ${scoreColor}; padding: 12px 18px; border-radius: 8px; margin-bottom: 20px; text-align: center;">
          <div style="color: #fff; font-size: 18px; font-weight: bold; letter-spacing: 1px;">
            ${leadScore.emoji} ${leadScore.score} LEAD &middot; ${leadScore.points} pts
          </div>
          ${leadScore.reasons.length > 0 ? `<div style="color: rgba(255,255,255,0.85); font-size: 12px; margin-top: 4px;">${esc(leadScore.reasons.join(' · '))}</div>` : ''}
        </div>
        <div style="border-bottom: 3px solid #B0161C; padding-bottom: 15px; margin-bottom: 20px;">
          <h2 style="color: #E9EEF5; margin: 0;">New Lead from Miller's Screen Website</h2>
        </div>
        <div style="background: #11151B; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1; width: 120px;">Name:</td>
              <td style="padding: 10px 0; color: #E9EEF5; font-weight: bold;">${esc(fullName ?? '')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Phone:</td>
              <td style="padding: 10px 0;"><a href="tel:${esc(phone ?? '')}" style="color: #B0161C; text-decoration: none;">${esc(phone ?? '')}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Email:</td>
              <td style="padding: 10px 0;"><a href="mailto:${esc(email ?? '')}" style="color: #B0161C; text-decoration: none;">${esc(email ?? '')}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Project Type:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${esc(projectType ?? '')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Timeline:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${esc(timeline || 'Not specified')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Budget:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${esc(budget || 'Not specified')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">City:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${esc(city ?? 'Not specified')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Form:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${esc(source || 'unknown')}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #A9B3C1;">Source:</td>
              <td style="padding: 10px 0; color: #E9EEF5;">${utmDisplay}</td>
            </tr>
          </table>
        </div>
        <div style="background: #11151B; padding: 20px; border-radius: 8px;">
          <h3 style="color: #A9B3C1; margin-top: 0; font-size: 14px;">Project Details:</h3>
          <p style="color: #E9EEF5; line-height: 1.6; margin: 0;">${esc(message ?? 'No additional details provided')}</p>
        </div>
        <p style="color: #A9B3C1; font-size: 12px; margin-top: 20px; text-align: center;">
          Submitted at: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })}
        </p>
      </div>
    `

    try {
      const emailResponse = await fetch('https://apps.abacus.ai/api/sendNotificationEmail', {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deployment_token: process.env.ABACUSAI_API_KEY ?? '',
          app_id: process.env.WEB_APP_ID ?? '',
          notification_id: process.env.NOTIF_ID_LEAD_FORM_SUBMISSION ?? '',
          subject: `${leadScore.emoji} ${leadScore.score}: ${projectType ?? 'Project'} - ${fullName ?? 'Unknown'}`,
          body: htmlBody,
          is_html: true,
          recipient_email: 'millersscreenoffice@gmail.com',
          sender_email: `noreply@${hostname}`,
          sender_alias: "Miller's Screen",
        }),
      })

      const emailResult = await emailResponse?.json?.().catch(() => ({}))
      if (!emailResponse.ok || !emailResult?.success) console.error('Lead notification unavailable; saved lead remains in database')
    } catch (emailError) {
      console.error('Lead notification failed; saved lead remains in database')
    }

    return NextResponse.json({ success: true, leadId: lead?.id ?? '', score: leadScore.score })
  } catch (error) {
    console.error('Lead submission failed')
    return NextResponse.json(
      { success: false, message: 'Failed to submit lead' },
      { status: 500 }
    )
  }
}
