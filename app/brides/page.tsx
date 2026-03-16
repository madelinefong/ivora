'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { CheckCircle, Heart } from 'lucide-react'
import Link from 'next/link'

export default function BridesPage() {
  const [form, setForm] = useState({
    name: '', partner_name: '', email: '', phone: '',
    wedding_date: '', venue_name: '', venue_address: '',
    venue_city: '', venue_state: '', guest_count: '1',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { error: err } = await supabase.from('brides').insert({
        ...form,
        guest_count: parseInt(form.guest_count),
      })
      if (err) throw err
      setSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Nav />
      <main className="pt-16">
        {/* Hero */}
        <section className="py-20"
          style={{ background: 'linear-gradient(135deg, #FDFBF7 0%, #FAF6ED 50%, #F5EDDB 100%)' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <Heart size={14} className="text-blush-500 fill-blush-500" />
                  <span className="section-subtitle">For Couples</span>
                </div>
                <h1 className="section-title mb-6">
                  Start your journey to a radiant wedding smile.
                </h1>
                <p className="font-body text-dark-700/60 leading-relaxed mb-8">
                  Create your couple profile and we'll match you with available dentists in your area. Browse, compare, and book — all in one place.
                </p>
                <div className="space-y-3">
                  {[
                    'Create your profile in under 3 minutes',
                    'Get matched with local dentists near your venue',
                    'Book and pay securely online',
                    'Enjoy radiant smiles on your wedding day',
                  ].map(item => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-blush-500" />
                      <span className="font-body text-sm text-dark-700/70">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-ivory-200 p-2">
                <div className="bg-ivory-50 p-6">
                  <p className="font-display text-lg font-medium text-dark-900 mb-1">Already registered?</p>
                  <p className="font-body text-sm text-dark-700/50 mb-4">Head to our booking page to find and book a dentist.</p>
                  <Link href="/booking" className="btn-primary text-xs py-2.5 px-5">Go to Booking</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-6">
            {success ? (
              <div className="text-center py-16">
                <CheckCircle size={56} className="text-sage-500 mx-auto mb-6" />
                <h2 className="font-display text-4xl font-light italic text-dark-900 mb-4">
                  You're on the list!
                </h2>
                <p className="font-body text-dark-700/60 leading-relaxed max-w-md mx-auto mb-8">
                  Your profile has been created. Now browse our directory to find the perfect dentist for your big day.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/directory" className="btn-primary">Browse Dentists</Link>
                  <Link href="/booking" className="btn-secondary">Book a Session</Link>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center mb-12">
                  <p className="section-subtitle mb-3">Create Your Profile</p>
                  <h2 className="section-title">Tell us about your wedding</h2>
                </div>

                {error && (
                  <div className="bg-blush-500/10 border border-blush-500/30 text-blush-600 px-4 py-3 text-sm font-body mb-6">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8 bg-ivory-50 border border-ivory-200 p-8">
                  {/* Couple Info */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      The Couple
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="label">Your Name *</label>
                        <input required className="input-field" placeholder="Emma Johnson"
                          value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Partner's Name *</label>
                        <input required className="input-field" placeholder="Michael Chen"
                          value={form.partner_name} onChange={e => setForm(f => ({ ...f, partner_name: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Email Address *</label>
                        <input required type="email" className="input-field" placeholder="emma@email.com"
                          value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Phone Number *</label>
                        <input required className="input-field" placeholder="(555) 000-0000"
                          value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                      </div>
                    </div>
                  </div>

                  {/* Wedding Details */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      Wedding Details
                    </h3>
                    <div className="space-y-5">
                      <div>
                        <label className="label">Wedding Date *</label>
                        <input required type="date" className="input-field"
                          min={new Date().toISOString().split('T')[0]}
                          value={form.wedding_date} onChange={e => setForm(f => ({ ...f, wedding_date: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Venue Name *</label>
                        <input required className="input-field" placeholder="The Grand Ballroom"
                          value={form.venue_name} onChange={e => setForm(f => ({ ...f, venue_name: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Venue Address *</label>
                        <input required className="input-field" placeholder="123 Wedding Lane"
                          value={form.venue_address} onChange={e => setForm(f => ({ ...f, venue_address: e.target.value }))} />
                      </div>
                      <div className="grid grid-cols-2 gap-5">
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
                      <div className="max-w-xs">
                        <label className="label">Number of Sessions Needed</label>
                        <input type="number" min="1" max="50" className="input-field"
                          value={form.guest_count} onChange={e => setForm(f => ({ ...f, guest_count: e.target.value }))} />
                        <p className="font-body text-xs text-dark-700/40 mt-1.5">Count of people wanting whitening</p>
                      </div>
                    </div>
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-blush w-full justify-center py-4 disabled:opacity-50">
                    <Heart size={14} className={loading ? '' : 'fill-white'} />
                    {loading ? 'Creating Profile...' : 'Create My Profile'}
                  </button>
                </form>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
