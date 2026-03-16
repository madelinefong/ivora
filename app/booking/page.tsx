'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import type { Dentist } from '@/lib/supabase'
import { MapPin, DollarSign, Clock, Star, ChevronRight, Minus, Plus, Calendar } from 'lucide-react'
import Link from 'next/link'

const DEMO_DENTISTS: Dentist[] = [
  {
    id: '1', name: 'Dr. Sarah Chen', practice_name: 'Radiant Smiles Dental',
    email: 'sarah@radiantsmiles.com', phone: '(415) 555-0101',
    city: 'San Francisco', state: 'CA', zip: '94102',
    bio: 'Specializing in cosmetic dentistry for over 12 years.',
    services: ['Professional LED Whitening', 'Sensitive Teeth Whitening'],
    price_per_session: 175, travel_radius_miles: 30, available: true, created_at: '',
  },
  {
    id: '2', name: 'Dr. Marcus Webb', practice_name: 'Elite Dental Studio',
    email: 'marcus@elitedental.com', phone: '(415) 555-0202',
    city: 'Oakland', state: 'CA', zip: '94601',
    bio: 'Award-winning cosmetic dentist passionate about transforming smiles.',
    services: ['Professional LED Whitening', 'Custom Tray Whitening'],
    price_per_session: 150, travel_radius_miles: 25, available: true, created_at: '',
  },
  {
    id: '3', name: 'Dr. Priya Sharma', practice_name: 'Luminary Dental',
    email: 'priya@luminarydental.com', phone: '(510) 555-0303',
    city: 'Berkeley', state: 'CA', zip: '94710',
    bio: 'Creating brighter smiles for over 8 years.',
    services: ['Professional LED Whitening', 'Group Package Sessions'],
    price_per_session: 160, travel_radius_miles: 35, available: true, created_at: '',
  },
]

function BookingContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const preselectedId = searchParams.get('dentist')
  const [dentists, setDentists] = useState<Dentist[]>([])
  const [selected, setSelected] = useState<Dentist | null>(null)
  const [sessions, setSessions] = useState(1)
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    wedding_date: '', venue_name: '', venue_address: '',
    venue_city: '', venue_state: '', notes: '',
  })
  const [step, setStep] = useState<'select' | 'details' | 'review'>('select')
  const [loading, setLoading] = useState(false)
  const [bookingId, setBookingId] = useState<string | null>(null)

  useEffect(() => {
    async function fetchDentists() {
      const { data } = await supabase.from('dentists').select('*').eq('available', true)
      const list = (data && data.length > 0) ? data : DEMO_DENTISTS
      setDentists(list)
      if (preselectedId) {
        const found = list.find(d => d.id === preselectedId)
        if (found) { setSelected(found); setStep('details') }
      }
    }
    fetchDentists()
  }, [preselectedId])

  const total = selected ? selected.price_per_session * sessions : 0
  const platformFee = total * 0.05
  const grandTotal = total + platformFee

  const handleBook = async () => {
    if (!selected) return
    setLoading(true)
    try {
      // First create/find bride
      const { data: bride, error: brideErr } = await supabase
        .from('brides')
        .upsert({ name: form.name, partner_name: 'Partner', email: form.email, phone: form.phone,
          wedding_date: form.wedding_date, venue_name: form.venue_name,
          venue_address: form.venue_address, venue_city: form.venue_city,
          venue_state: form.venue_state, guest_count: sessions }, { onConflict: 'email' })
        .select().single()

      if (brideErr) throw brideErr

      // Create booking
      const { data: booking, error: bookErr } = await supabase
        .from('bookings')
        .insert({
          bride_id: bride.id, dentist_id: selected.id,
          wedding_date: form.wedding_date, venue_name: form.venue_name,
          venue_address: `${form.venue_address}, ${form.venue_city}, ${form.venue_state}`,
          session_count: sessions, total_price: grandTotal,
          status: 'pending', notes: form.notes,
        })
        .select().single()

      if (bookErr) throw bookErr
      setBookingId(booking.id)

      // Redirect to checkout
      router.push(`/checkout?booking=${booking.id}&total=${grandTotal}&dentist=${encodeURIComponent(selected.name)}&sessions=${sessions}`)
    } catch (err: any) {
      console.error(err)
      // For demo - just redirect to checkout
      router.push(`/checkout?demo=true&total=${grandTotal}&dentist=${encodeURIComponent(selected?.name || '')}&sessions=${sessions}`)
    } finally {
      setLoading(false)
    }
  }

  const INITIALS_COLORS = ['bg-blush-400/20 text-blush-600', 'bg-sage-400/20 text-sage-600', 'bg-gold-400/20 text-gold-500', 'bg-dark-700/10 text-dark-700']

  return (
    <div className="min-h-screen bg-ivory-50">
      {/* Steps indicator */}
      <div className="bg-white border-b border-ivory-200 py-4">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex items-center gap-4">
            {(['select', 'details', 'review'] as const).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium font-body
                  ${step === s ? 'bg-dark-900 text-ivory-50' :
                    (step === 'details' && s === 'select') || (step === 'review' && s !== 'review')
                      ? 'bg-sage-400/20 text-sage-600' : 'bg-ivory-200 text-dark-700/40'}`}>
                  {i + 1}
                </div>
                <span className={`font-body text-xs capitalize ${step === s ? 'text-dark-900 font-medium' : 'text-dark-700/40'}`}>
                  {s === 'select' ? 'Choose Dentist' : s === 'details' ? 'Your Details' : 'Review & Pay'}
                </span>
                {i < 2 && <div className="w-8 h-px bg-ivory-200 ml-2" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Step 1: Select Dentist */}
        {step === 'select' && (
          <div>
            <h2 className="section-title mb-8">Choose your dentist</h2>
            <div className="space-y-4">
              {dentists.map((d, i) => {
                const colorClass = INITIALS_COLORS[i % INITIALS_COLORS.length]
                const initials = d.name.split(' ').filter(Boolean).slice(-2).map(n => n[0]).join('')
                return (
                  <div key={d.id}
                    onClick={() => { setSelected(d); setStep('details') }}
                    className={`bg-white border p-6 cursor-pointer transition-all hover:border-dark-700 hover:shadow-md group
                      ${selected?.id === d.id ? 'border-dark-900' : 'border-ivory-200'}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display text-lg font-medium flex-shrink-0 ${colorClass}`}>
                          {initials}
                        </div>
                        <div>
                          <h3 className="font-display text-xl font-medium text-dark-900">{d.name}</h3>
                          <p className="font-body text-xs text-dark-700/50">{d.practice_name}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div className="flex items-center gap-1">
                              <MapPin size={11} className="text-blush-500" />
                              <span className="font-body text-xs text-dark-700/50">{d.city}, {d.state}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock size={11} className="text-sage-500" />
                              <span className="font-body text-xs text-dark-700/50">{d.travel_radius_miles} mi radius</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-display text-2xl font-light text-dark-900">${d.price_per_session}</p>
                        <p className="font-body text-xs text-dark-700/40">per session</p>
                        <ChevronRight size={16} className="ml-auto mt-2 text-dark-700/30 group-hover:text-dark-900 transition-colors" />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="mt-8 text-center">
              <p className="font-body text-sm text-dark-700/50">Not finding the right fit?</p>
              <Link href="/directory" className="font-body text-sm text-dark-900 underline underline-offset-2 hover:text-blush-500">
                Browse the full directory
              </Link>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 'details' && selected && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center gap-3">
                <button onClick={() => setStep('select')} className="text-dark-700/50 hover:text-dark-900 font-body text-sm underline underline-offset-2">
                  ← Back
                </button>
                <h2 className="section-title">Your details</h2>
              </div>

              <div className="bg-white border border-ivory-200 p-8 space-y-6">
                <div>
                  <h3 className="font-display text-lg font-medium mb-4">Contact Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Your Name *</label>
                      <input required className="input-field" placeholder="Emma Johnson"
                        value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">Email *</label>
                      <input required type="email" className="input-field" placeholder="emma@email.com"
                        value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">Phone *</label>
                      <input required className="input-field" placeholder="(555) 000-0000"
                        value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">Wedding Date *</label>
                      <input required type="date" className="input-field"
                        min={new Date().toISOString().split('T')[0]}
                        value={form.wedding_date} onChange={e => setForm(f => ({ ...f, wedding_date: e.target.value }))} />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg font-medium mb-4">Venue Details</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="label">Venue Name *</label>
                      <input required className="input-field" placeholder="The Grand Ballroom"
                        value={form.venue_name} onChange={e => setForm(f => ({ ...f, venue_name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">Venue Address *</label>
                      <input required className="input-field" placeholder="123 Wedding Ave"
                        value={form.venue_address} onChange={e => setForm(f => ({ ...f, venue_address: e.target.value }))} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="label">City *</label>
                        <input required className="input-field" placeholder="San Francisco"
                          value={form.venue_city} onChange={e => setForm(f => ({ ...f, venue_city: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">State *</label>
                        <input required className="input-field" placeholder="CA" maxLength={2}
                          value={form.venue_state} onChange={e => setForm(f => ({ ...f, venue_state: e.target.value.toUpperCase() }))} />
                      </div>
                    </div>
                    <div>
                      <label className="label">Additional Notes</label>
                      <textarea rows={3} className="input-field resize-none" placeholder="Any special requests or venue access information..."
                        value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-lg font-medium mb-4">Number of Sessions</h3>
                  <div className="flex items-center gap-4">
                    <button type="button" onClick={() => setSessions(Math.max(1, sessions - 1))}
                      className="w-10 h-10 border border-ivory-300 flex items-center justify-center hover:bg-ivory-100 transition-colors">
                      <Minus size={14} />
                    </button>
                    <div className="text-center">
                      <span className="font-display text-3xl font-light text-dark-900">{sessions}</span>
                      <p className="font-body text-xs text-dark-700/40 mt-0.5">session{sessions !== 1 ? 's' : ''}</p>
                    </div>
                    <button type="button" onClick={() => setSessions(Math.min(50, sessions + 1))}
                      className="w-10 h-10 border border-ivory-300 flex items-center justify-center hover:bg-ivory-100 transition-colors">
                      <Plus size={14} />
                    </button>
                    <p className="font-body text-xs text-dark-700/40 ml-2">= {sessions} person{sessions !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (!form.name || !form.email || !form.wedding_date || !form.venue_name || !form.venue_city) {
                      alert('Please fill in all required fields')
                      return
                    }
                    setStep('review')
                  }}
                  className="btn-primary w-full justify-center py-4">
                  Continue to Review
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {/* Summary sidebar */}
            <div>
              <div className="bg-white border border-ivory-200 p-6 sticky top-24">
                <h3 className="font-display text-lg font-medium mb-4">Your Selection</h3>
                <div className="border-b border-ivory-200 pb-4 mb-4">
                  <p className="font-body font-medium text-sm text-dark-900">{selected.name}</p>
                  <p className="font-body text-xs text-dark-700/50">{selected.practice_name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <MapPin size={10} className="text-blush-500" />
                    <span className="font-body text-xs text-dark-700/50">{selected.city}, {selected.state}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-dark-700/60">${selected.price_per_session} × {sessions}</span>
                    <span className="text-dark-900">${(selected.price_per_session * sessions).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm font-body">
                    <span className="text-dark-700/60">Platform fee (5%)</span>
                    <span className="text-dark-900">${platformFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-ivory-200 pt-2 flex justify-between font-medium font-body">
                    <span>Total</span>
                    <span className="font-display text-xl">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Review */}
        {step === 'review' && selected && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <button onClick={() => setStep('details')} className="text-dark-700/50 hover:text-dark-900 font-body text-sm underline underline-offset-2">
                  ← Back
                </button>
                <h2 className="section-title">Review your booking</h2>
              </div>

              <div className="bg-white border border-ivory-200 p-8 space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <p className="label">Dentist</p>
                    <p className="font-body text-sm text-dark-900">{selected.name}</p>
                    <p className="font-body text-xs text-dark-700/50">{selected.practice_name}</p>
                  </div>
                  <div>
                    <p className="label">Sessions</p>
                    <p className="font-body text-sm text-dark-900">{sessions} session{sessions !== 1 ? 's' : ''}</p>
                    <p className="font-body text-xs text-dark-700/50">${selected.price_per_session} each</p>
                  </div>
                  <div>
                    <p className="label">Wedding Date</p>
                    <p className="font-body text-sm text-dark-900">{form.wedding_date ? new Date(form.wedding_date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '-'}</p>
                  </div>
                  <div>
                    <p className="label">Contact</p>
                    <p className="font-body text-sm text-dark-900">{form.name}</p>
                    <p className="font-body text-xs text-dark-700/50">{form.email}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="label">Venue</p>
                    <p className="font-body text-sm text-dark-900">{form.venue_name}</p>
                    <p className="font-body text-xs text-dark-700/50">{form.venue_address}, {form.venue_city}, {form.venue_state}</p>
                  </div>
                  {form.notes && (
                    <div className="col-span-2">
                      <p className="label">Notes</p>
                      <p className="font-body text-sm text-dark-900">{form.notes}</p>
                    </div>
                  )}
                </div>

                <div className="border-t border-ivory-200 pt-6 space-y-3">
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-dark-700/60">Subtotal ({sessions} × ${selected.price_per_session})</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-body text-sm">
                    <span className="text-dark-700/60">Platform fee (5%)</span>
                    <span>${platformFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-display text-xl border-t border-ivory-200 pt-3">
                    <span>Total Due</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleBook}
                  disabled={loading}
                  className="btn-blush w-full justify-center py-4 text-base disabled:opacity-50">
                  {loading ? 'Processing...' : 'Proceed to Payment'}
                  <ChevronRight size={16} />
                </button>
                <p className="font-body text-xs text-dark-700/40 text-center">
                  Secure payment powered by Stripe. Full refund available up to 14 days before your event.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-dark-900 p-6 text-ivory-50">
                <h3 className="font-display text-lg mb-4 text-ivory-50">What happens next?</h3>
                <div className="space-y-4">
                  {[
                    { step: '1', text: 'Pay securely via Stripe' },
                    { step: '2', text: `${selected.name} receives your booking` },
                    { step: '3', text: 'Confirmation within 24 hours' },
                    { step: '4', text: 'Dentist arrives at your venue on the day' },
                  ].map(item => (
                    <div key={item.step} className="flex gap-3">
                      <div className="w-5 h-5 rounded-full bg-ivory-100/10 flex items-center justify-center text-xs text-ivory-100/50 font-body flex-shrink-0">
                        {item.step}
                      </div>
                      <p className="font-body text-xs text-ivory-100/60 leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function BookingPage() {
  return (
    <>
      <Nav />
      <main className="pt-16">
        <Suspense fallback={<div className="flex items-center justify-center min-h-screen"><p className="font-body text-dark-700/50">Loading...</p></div>}>
          <BookingContent />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
