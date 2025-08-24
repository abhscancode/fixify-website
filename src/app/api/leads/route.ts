// src/app/api/leads/route.ts
import { NextRequest } from 'next/server'
import { Resend } from 'resend'

export const runtime = 'nodejs'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  console.log('🚀 Leads API called')
  
  try {
    // Parse request
    const body = await req.json()
    console.log('📝 Received data:', body)
    
    const { name, phone, serviceType, message, source } = body

    // Basic validation
    if (!name?.trim()) {
      return Response.json({ ok: false, error: 'Name is required' }, { status: 400 })
    }
    if (!phone?.trim()) {
      return Response.json({ ok: false, error: 'Phone is required' }, { status: 400 })
    }
    if (!serviceType) {
      return Response.json({ ok: false, error: 'Service type is required' }, { status: 400 })
    }

    // Create email content
    const emailSubject = `🔧 New Service Request from ${name}`
    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #f59e0b;">🔧 New Service Request</h2>
        <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Service Type:</strong> ${serviceType}</p>
          <p><strong>Source:</strong> ${source || 'Website'}</p>
          ${message ? `<p><strong>Message:</strong> ${message}</p>` : ''}
          <p><strong>Time:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
        </div>
      </div>
    `

    console.log('📧 Preparing to send email...')
    console.log('From:', process.env.RESEND_FROM)
    console.log('To:', process.env.LEADS_TO)
    
    // Send email
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // Simplified sender
      to: ['fixifyservices007@gmail.com'],
      subject: emailSubject,
      html: emailHtml,
      text: `New Service Request from ${name}\nPhone: ${phone}\nService: ${serviceType}\n${message ? `Message: ${message}` : ''}`, // Add plain text version
    })

    console.log('📤 Email send result:')
    console.log('Success:', !!data)
    console.log('Data:', data)
    console.log('Error:', error)

    if (error) {
      console.error('❌ Email send failed:', error)
      return Response.json({ 
        ok: false, 
        error: 'Failed to send email',
        details: error 
      }, { status: 500 })
    }

    console.log('✅ Email sent successfully!')
    console.log('Email ID:', data?.id)

    return Response.json({ 
      ok: true, 
      message: 'Email sent successfully',
      emailId: data?.id 
    })

  } catch (error) {
    console.error('💥 API Error:', error)
    return Response.json({ 
      ok: false, 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 })
  }
}