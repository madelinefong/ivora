'use client'
import { useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { CheckCircle, Sparkles, Calendar, Mail } from 'lucide-react'
import Link from 'next/link'

function SuccessContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const bookingId = searchParams.get('booking')

  useEffect(() => {
    // Could fetch booking details here to show full summary
  }, [bookingId])

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-ivory-50">
      <div className="max-w-xl mx-auto px-6 text-center">
        {/* Animated success icon */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-sage-400/20 animate-ping opacity-30" />
          <div className="relative w-24 h-24 rounded-full bg-sage-400/20 flex items-center justify-center">
            <CheckCircle size={48} className="text-sage-500" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <Sparkles size={16} className="text-gold-400" />
          <p className="section-subtitle">Payment Successful</p>
          <Sparkles size={16} className="text-gold-400" />
        </div>

        <h1 className="font-display text-5xl font-light italic text-dark-900 mb-4">
          You're all set!
        </h1>
        <p className="font-body text-dark-700/60 leading-relaxed mb-8">
          Your teeth whitening session has been booked and confirmed. Get ready to shine on your wedding day.
        </p>

        {/* Next steps */}
        <div className="bg-white border border-ivory-200 p-8 text-left mb-8 space-y-5">
          <h3 className="font-display text-xl font-medium text-dark-900">What happens next</h3>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-blush-400/15 flex items-center justify-center flex-shrink-0">
              <Mail size={14} className="text-blush-500" />
            </div>
            <div>
              <p className="font-body font-medium text-sm text-dark-900">Confirmation email sent</p>
              <p className="font-body text-xs text-dark-700/50 mt-0.5">Check your inbox for your booking receipt and details.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-sage-400/15 flex items-center justify-center flex-shrink-0">
              <Calendar size={14} className="text-sage-500" />
            </div>
            <div>
              <p className="font-body font-medium text-sm text-dark-900">Dentist confirmation within 24 hours</p>
              <p className="font-body text-xs text-dark-700/50 mt-0.5">Your dentist will reach out to confirm logistics and timing at your venue.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-gold-400/15 flex items-center justify-center flex-shrink-0">
              <Sparkles size={14} className="text-gold-500" />
            </div>
            <div>
              <p className="font-body font-medium text-sm text-dark-900">Smile on your wedding day</p>
              <p className="font-body text-xs text-dark-700/50 mt-0.5">Your dentist will arrive with all equipment and ensure everyone leaves glowing.</p>
            </div>
          </div>
        </div>

        {bookingId && (
          <p className="font-body text-xs text-dark-700/40 mb-6">
            Booking reference: <span className="font-medium text-dark-700/60">{bookingId}</span>
          </p>
        )}

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/directory" className="btn-secondary">Explore More Dentists</Link>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutSuccessPage() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <p className="font-body text-dark-700/50">Loading...</p>
          </div>
        }>
          <SuccessContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
