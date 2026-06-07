import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const booking = await req.json()

  // Log for now — replace with n8n webhook URL when ready
  console.log('New booking:', booking)

  // To connect n8n: uncomment and add your webhook URL
  // await fetch('https://your-n8n-instance.com/webhook/bookings', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(booking),
  // })

  return NextResponse.json({ success: true })
}
