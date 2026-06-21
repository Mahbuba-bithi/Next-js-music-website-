import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { name, email, message } = body

    // For now just log — integrate email or DB here later
    console.log('Contact form submission:', { name, email, message })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Failed to handle contact POST', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
