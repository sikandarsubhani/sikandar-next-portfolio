import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = contactSchema.parse(body)

    // If you have Resend configured, uncomment this:
    // import { Resend } from 'resend'
    // const resend = new Resend(process.env.RESEND_API_KEY)
    // await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: 'sikandarsubhani37@gmail.com',
    //   subject: `New contact from ${data.name}`,
    //   text: `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
    // })

    // For now, just log the contact submission
    console.log('Contact form submission:', data)

    return NextResponse.json({ success: true, message: 'Message received!' })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { success: false, message: 'Failed to send message' },
      { status: 500 }
    )
  }
}
