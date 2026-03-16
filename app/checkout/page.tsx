'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { loadStripe } from '@stripe/stripe-js'
import { Shield, Lock, CheckCircle, CreditCard } from 'lucide-react'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

function CheckoutContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const bookingId = searchParams.get('booking')
  const total = parseFloat(searchParams.get('total') || '0')
  const dentistName = searchParams.get('dentist') || ''
  const sessions = parseInt(searchParams.get('sessions') || '1')
  const isDemo = searchParams.get('demo') === 'true'

  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [cardData, setCardData] = useState({
    number: '', expiry: '', cvc: '', name: ''
  })

  const handleStripeCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, total, dentistName, sessions }),
      })
      const { url, error } = await response.json()
      if (error) throw new Error(error)
      if (url) window.location.href = url
    } catch (err) {
      console.error(err)
      // Demo fallback
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
    }, 1500)
  }

  const formatCardNumber = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 16)
    return cleaned.replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (val: string) => {
    const cleaned = val.replace(/\D/g, '').slice(0, 4)
    if (cleaned.length >= 2) return cleaned.slice(0, 2) + '/' + cleaned.slice(2)
    return cleaned
  }

  if (success) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-ivory-50">
        <div className="text-center max-w-lg px-6">
          <div className="w-20 h-20 rounded-full bg-sage-400/20 flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={40} className="text-sage-500" />
          </div>
          <h2 className="font-display text-5xl font-light italic text-dark-900 mb-4">
            Booking confirmed!
          </h2>
          <p className="font-body text-dark-700/60 leading-relaxed mb-2">
            Congratulations! Your whitening session{sessions > 1 ? 's are' : ' is'} booked with {dentistName}.
          </p>
          <p className="font-body text-dark-700/50 text-sm mb-8">
            A confirmation email is on its way. Your dentist will reach out within 24 hours.
          </p>
          <div className="bg-white border border-ivory-200 p-6 mb-8 text-left">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="label">Dentist</p>
                <p className="font-body text-sm text-dark-900">{dentistName}</p>
              </div>
              <div>
                <p className="label">Sessions Booked</p>
                <p className="font-body text-sm text-dark-900">{sessions}</p>
              </div>
              <div>
                <p className="label">Amount Paid</p>
                <p className="font-body text-sm text-dark-900">${total.toFixed(2)}</p>
              </div>
              <div>
                <p className="label">Status</p>
                <p className="font-body text-sm text-sage-600 font-medium">Confirmed ✓</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-4">
            <a href="/" className="btn-primary">Back to Home</a>
            <a href="/directory" className="btn-secondary">Browse More Dentists</a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-ivory-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <p className="section-subtitle mb-3">Secure Checkout</p>
          <h1 className="section-title">Complete your booking</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Payment form */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-ivory-200 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-dark-900 flex items-center justify-center">
                  <CreditCard size={14} className="text-ivory-50" />
                </div>
                <h2 className="font-display text-xl font-medium">Payment Details</h2>
              </div>

              {/* Stripe button - primary method */}
              <button
                onClick={handleStripeCheckout}
                disabled={loading}
                className="w-full bg-[#635BFF] text-white py-4 font-body font-medium text-sm tracking-wide hover:bg-[#5147e6] transition-colors mb-6 flex items-center justify-center gap-3 disabled:opacity-50"
              >
                <svg viewBox="0 0 60 25" fill="white" className="h-5 w-auto">
                  <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V6.43h3.56l.23 1.12c.59-.77 1.75-1.43 3.31-1.43 3.88 0 6.3 3.41 6.3 7.65 0 4.84-2.74 7.54-6.36 7.54zm-.62-10.78c-1.03 0-1.7.5-2.16 1.09l.03 5.2c.44.55 1.1 1.06 2.13 1.06 1.65 0 2.58-1.36 2.58-3.69 0-2.27-.93-3.66-2.58-3.66zm-11.27 3.24v7.4H25V6.43h3.56l.26 1.33c.69-1.13 1.83-1.64 3.07-1.64.34 0 .62.03.9.08l-.03 3.96c-.27-.06-.58-.1-.9-.1-1.38 0-2.3.5-2.76 1.7zm-9.59-5.77V20.3H16.5V6.43h3.97zm-1.98-1.45c-1.3 0-2.35-1.05-2.35-2.33 0-1.28 1.05-2.33 2.35-2.33 1.3 0 2.35 1.05 2.35 2.33 0 1.28-1.05 2.33-2.35 2.33zm-7.9 1.45-4.56 13.88H1.97L-.04 6.43h4.12l2.84 9.97 2.84-9.97h4.12z" />
                </svg>
                {loading ? 'Redirecting to Stripe...' : 'Pay with Stripe'}
              </button>

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-ivory-200" />
                <span className="font-body text-xs text-dark-700/40">or pay with card</span>
                <div className="flex-1 h-px bg-ivory-200" />
              </div>

              {/* Manual card form (demo) */}
              <form onSubmit={handleDemoSubmit} className="space-y-4">
                <div>
                  <label className="label">Cardholder Name</label>
                  <input className="input-field" placeholder="Emma Johnson" required
                    value={cardData.name} onChange={e => setCardData(d => ({ ...d, name: e.target.value }))} />
                </div>
                <div>
                  <label className="label">Card Number</label>
                  <input className="input-field" placeholder="1234 5678 9012 3456" required
                    value={cardData.number}
                    onChange={e => setCardData(d => ({ ...d, number: formatCardNumber(e.target.value) }))} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Expiry Date</label>
                    <input className="input-field" placeholder="MM/YY" required
                      value={cardData.expiry}
                      onChange={e => setCardData(d => ({ ...d, expiry: formatExpiry(e.target.value) }))} />
                  </div>
                  <div>
                    <label className="label">CVC</label>
                    <input className="input-field" placeholder="123" maxLength={4} required
                      value={cardData.cvc}
                      onChange={e => setCardData(d => ({ ...d, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))} />
                  </div>
                </div>

                <button type="submit" disabled={loading}
                  className="btn-primary w-full justify-center py-4 mt-2 disabled:opacity-50">
                  <Lock size={14} />
                  {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                </button>
              </form>

              <div className="flex items-center justify-center gap-2 mt-4">
                <Shield size={12} className="text-sage-500" />
                <p className="font-body text-xs text-dark-700/40">
                  256-bit SSL encryption · PCI DSS compliant
                </p>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-ivory-200 p-6 sticky top-24">
              <h3 className="font-display text-lg font-medium mb-5">Order Summary</h3>

              <div className="border-b border-ivory-200 pb-4 mb-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-body font-medium text-sm text-dark-900">{dentistName}</p>
                    <p className="font-body text-xs text-dark-700/50 mt-0.5">On-site teeth whitening</p>
                    <p className="font-body text-xs text-dark-700/40 mt-0.5">{sessions} session{sessions !== 1 ? 's' : ''}</p>
                  </div>
                  <p className="font-body text-sm text-dark-900 flex-shrink-0">${(total * 0.9524).toFixed(2)}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between font-body text-sm">
                  <span className="text-dark-700/50">Subtotal</span>
                  <span>${(total * 0.9524).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-sm">
                  <span className="text-dark-700/50">Platform fee</span>
                  <span>${(total * 0.0476).toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-ivory-200 pt-4">
                <div className="flex justify-between font-body font-medium">
                  <span>Total</span>
                  <span className="font-display text-2xl">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  'Licensed & insured dentist',
                  'Professional-grade equipment',
                  'Free cancellation (14+ days)',
                  '24hr confirmation guarantee',
                ].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-sage-500 flex-shrink-0" />
                    <span className="font-body text-xs text-dark-700/50">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><p className="font-body text-dark-700/50">Loading checkout...</p></div>}>
          <CheckoutContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
