// src/app/api/resend-test/route.ts
import { NextRequest } from 'next/server'
import { Resend } from 'resend'

export async function GET() {
  try {
    console.log('=== RESEND TEST ===')
    console.log('RESEND_API_KEY exists:', !!process.env.RESEND_API_KEY)
    console.log('RESEND_API_KEY:', process.env.RESEND_API_KEY?.substring(0, 10) + '...')
    
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    // Test with a simple email
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // Simplified
      to: ['fixifyservices007@gmail.com'],
      subject: 'TEST - Resend Working ✅',
      html: `
        <h2>🧪 SUCCESS! Resend is working!</h2>
        <p><strong>If you see this email, everything is configured correctly.</strong></p>
        <p>Time: ${new Date().toISOString()}</p>
        <p>From your Fixify app 🔧</p>
      `,
      text: `SUCCESS! Resend is working! Time: ${new Date().toISOString()}`, // Add plain text
    })

    console.log('Test email result:')
    console.log('Data:', data)
    console.log('Error:', error)

    if (error) {
      return Response.json({ 
        ok: false, 
        error: 'Resend test failed',
        details: error 
      }, { status: 500 })
    }

    return Response.json({ 
      ok: true, 
      message: 'Test email sent successfully',
      emailId: data?.id,
      data 
    })

  } catch (err) {
    console.error('Test failed:', err)
    return Response.json({ 
      ok: false, 
      error: err instanceof Error ? err.message : 'Unknown error' 
    }, { status: 500 })
  }
}