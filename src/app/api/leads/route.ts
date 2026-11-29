// src/app/api/leads/route.ts
import { NextRequest } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'
const resend = new Resend(process.env.RESEND_API_KEY)

function humanizeServiceType(code?: string) {
  switch (code) {
    case 'HOME_APPLIANCES': return 'Book a service for Home Appliances'
    case 'CCTV': return 'Book a service for CCTV'
    case 'NETWORKING': return 'Book a service for Networking'
    case 'AMC_PLAN': return 'Enquiry about AMC Plan'
    default: return code || '—'
  }
}
function humanizeSource(s?: string) {
  if (!s) return 'Website'
  if (s === 'hero_modal') return 'Website – Hero popup form'
  if (s === 'amc_partner_page') return 'Website – Become an AMC Partner page'
  if (s === 'contact_section') return 'Website – Contact section'
  return s
}
function escapeHtml(str: string) {
  return String(str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, phone, email, serviceType, message, source, address } = body || {}

    if (!name?.trim()) return Response.json({ ok: false, error: 'Name is required' }, { status: 400 })
    if (!phone?.trim() && !email?.trim()) return Response.json({ ok: false, error: 'Phone or email is required' }, { status: 400 })
    if (!serviceType)   return Response.json({ ok: false, error: 'Service type is required' }, { status: 400 })

    const niceService = humanizeServiceType(serviceType)
    const niceSource = humanizeSource(source)
    const timeIST = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })

    const subjectPrefix =
      source === 'amc_partner_page' ? '🤝 New Partner Lead' : '🔧 New Service Request'
    const emailSubject = `${subjectPrefix} from ${name}`

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto;">
        <h2 style="color: #f59e0b; margin-bottom: 16px;">${subjectPrefix.replace('🤝 ', '')}</h2>
        <div style="background: #f9fafb; padding: 20px; border-radius: 12px; margin: 20px 0; border: 1px solid #e5e7eb;">
          <p style="margin: 0 0 8px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          ${phone ? `<p style="margin: 0 0 8px;"><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
          ${email ? `<p style="margin: 0 0 8px;"><strong>Email:</strong> ${escapeHtml(email)}</p>` : ''}
          <p style="margin: 0 0 8px;"><strong>Category:</strong> ${escapeHtml(niceService)}</p>
          <p style="margin: 0 0 8px;"><strong>Source:</strong> ${escapeHtml(niceSource)}</p>
          ${address ? `<p style="margin: 0 0 8px;"><strong>Address / Location:</strong> ${escapeHtml(address)}</p>` : ''}
          ${message ? `<p style="margin: 0 0 8px;"><strong>Message:</strong> ${escapeHtml(message)}</p>` : ''}
          <p style="margin: 12px 0 0; color: #374151;"><strong>Time:</strong> ${timeIST}</p>
        </div>
      </div>
    `

    const emailText = [
      subjectPrefix.replace('🤝 ', ''),
      `Name: ${name}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      ...(email ? [`Email: ${email}`] : []),
      `Category: ${niceService}`,
      `Source: ${niceSource}`,
      ...(address ? [`Address / Location: ${address}`] : []),
      ...(message ? [`Message: ${message}`] : []),
      `Time: ${timeIST}`,
    ].join('\n')

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM || 'Fixify <onboarding@resend.dev>',
      to: [process.env.LEADS_TO || 'fixifyservices007@gmail.com'],
      subject: emailSubject,
      html: emailHtml,
      text: emailText,
    })

    if (error) {
      return Response.json({ ok: false, error: 'Failed to send email', details: error }, { status: 500 })
    }

    return Response.json({ ok: true, message: 'Email sent successfully', emailId: data?.id })
  } catch (error) {
    return Response.json(
      { ok: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
