import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { bookingId, total, dentistName, sessions } = await req.json()

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `IVORA — On-Site Whitening with ${dentistName}`,
              description: `${sessions} professional teeth whitening session${sessions !== 1 ? 's' : ''} at your wedding venue`,
              images: [],
            },
            unit_amount: Math.round(total * 100),
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&booking=${bookingId}`,
      cancel_url: `${appUrl}/booking`,
      metadata: {
        bookingId: bookingId || '',
        dentistName,
        sessions: String(sessions),
      },
    })

    // Update booking with payment intent if we have a booking ID
    if (bookingId && session.payment_intent) {
      const admin = supabaseAdmin()
      await admin
        .from('bookings')
        .update({ stripe_payment_intent_id: session.payment_intent as string })
        .eq('id', bookingId)
    }

    return NextResponse.json({ url: session.url })
  } catch (error: any) {
    console.error('Stripe checkout error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    )
  }
}
