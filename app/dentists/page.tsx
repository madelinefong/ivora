'use client'
import { useState } from 'react'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { CheckCircle, Sparkles } from 'lucide-react'

const SERVICES = [
  'Professional LED Whitening',
  'Custom Tray Whitening',
  'Sensitive Teeth Whitening',
  'Group Package Sessions',
  'Pre-Wedding Consultations',
]

export default function DentistsPage() {
  const [form, setForm] = useState({
    name: '', practice_name: '', email: '', phone: '',
    city: '', state: '', zip: '', bio: '',
    price_per_session: '150', travel_radius_miles: '25',
    services: [] as string[],
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const toggleService = (s: string) => {
    setForm(f => ({
      ...f,
      services: f.services.includes(s) ? f.services.filter(x => x !== s) : [...f.services, s],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { error: err } = await supabase.from('dentists').insert({
        ...form,
        price_per_session: parseFloat(form.price_per_session),
        travel_radius_miles: parseInt(form.travel_radius_miles),
        services: form.services.length ? form.services : ['Professional LED Whitening'],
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
        <section className="py-20 bg-dark-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 70% 50%, #E8D5A3 0%, transparent 60%)' }} />
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="max-w-2xl">
              <p className="section-subtitle text-ivory-100/30 mb-4">For Dental Professionals</p>
              <h1 className="font-display text-5xl md:text-6xl font-light italic text-ivory-50 leading-tight mb-6">
                Join IVORA's network of wedding dentists.
              </h1>
              <p className="font-body text-ivory-100/50 leading-relaxed">
                Set your own rates, choose your availability, and earn premium income at weekend weddings. Our platform handles everything from discovery to payment.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg">
              {[
                { label: 'Avg. per event', value: '$1,200' },
                { label: 'Weekend events', value: '2–4/mo' },
                { label: 'Setup time', value: '5 min' },
              ].map(s => (
                <div key={s.label}>
                  <p className="font-display text-3xl font-light text-gold-300">{s.value}</p>
                  <p className="font-body text-xs text-ivory-100/30 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Form */}
        <section className="py-20 bg-ivory-50">
          <div className="max-w-3xl mx-auto px-6">
            {success ? (
              <div className="text-center py-20">
                <CheckCircle size={56} className="text-sage-500 mx-auto mb-6" />
                <h2 className="font-display text-4xl font-light italic text-dark-900 mb-4">Application received!</h2>
                <p className="font-body text-dark-700/60 leading-relaxed max-w-md mx-auto">
                  Thank you for applying to IVORA. Our team will review your application and reach out within 2 business days.
                </p>
                <div className="mt-8">
                  <a href="/" className="btn-primary">Back to Home</a>
                </div>
              </div>
            ) : (
              <>
                <div className="text-center mb-12">
                  <p className="section-subtitle mb-3">Apply Now</p>
                  <h2 className="section-title">Tell us about your practice</h2>
                </div>

                {error && (
                  <div className="bg-blush-500/10 border border-blush-500/30 text-blush-600 px-4 py-3 text-sm font-body mb-6">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-ivory-200 p-8">
                  {/* Personal Info */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="label">Full Name *</label>
                        <input required className="input-field" placeholder="Dr. Jane Smith"
                          value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Practice Name *</label>
                        <input required className="input-field" placeholder="Radiant Smiles Dental"
                          value={form.practice_name} onChange={e => setForm(f => ({ ...f, practice_name: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Email *</label>
                        <input required type="email" className="input-field" placeholder="dr.smith@practice.com"
                          value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Phone *</label>
                        <input required className="input-field" placeholder="(555) 000-0000"
                          value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      Location
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="md:col-span-3">
                        <label className="label">City *</label>
                        <input required className="input-field" placeholder="San Francisco"
                          value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">State *</label>
                        <input required className="input-field" placeholder="CA" maxLength={2}
                          value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value.toUpperCase() }))} />
                      </div>
                      <div>
                        <label className="label">ZIP Code *</label>
                        <input required className="input-field" placeholder="94102"
                          value={form.zip} onChange={e => setForm(f => ({ ...f, zip: e.target.value }))} />
                      </div>
                      <div>
                        <label className="label">Travel Radius (miles)</label>
                        <input type="number" min="5" max="100" className="input-field" placeholder="25"
                          value={form.travel_radius_miles} onChange={e => setForm(f => ({ ...f, travel_radius_miles: e.target.value }))} />
                      </div>
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      Services Offered
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {SERVICES.map(s => (
                        <button
                          type="button" key={s}
                          onClick={() => toggleService(s)}
                          className={`px-4 py-2 text-xs font-body border transition-colors ${form.services.includes(s)
                            ? 'bg-dark-900 text-ivory-50 border-dark-900'
                            : 'bg-white text-dark-700 border-ivory-300 hover:border-dark-700'
                            }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pricing */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      Pricing
                    </h3>
                    <div className="max-w-xs">
                      <label className="label">Price per Session (USD) *</label>
                      <div className="relative">
                        <span className="absolute left-4 top-3 text-sm text-dark-700/40">$</span>
                        <input required type="number" min="50" max="500" className="input-field pl-8"
                          placeholder="150"
                          value={form.price_per_session} onChange={e => setForm(f => ({ ...f, price_per_session: e.target.value }))} />
                      </div>
                      <p className="font-body text-xs text-dark-700/40 mt-2">Recommended: $120–$200 per session</p>
                    </div>
                  </div>

                  {/* Bio */}
                  <div>
                    <h3 className="font-display text-xl font-medium text-dark-900 mb-6 pb-3 border-b border-ivory-200">
                      About You
                    </h3>
                    <div>
                      <label className="label">Professional Bio</label>
                      <textarea rows={4} className="input-field resize-none"
                        placeholder="Tell couples about your experience, specialties, and why you love being part of weddings..."
                        value={form.bio} onChange={e => setForm(f => ({ ...f, bio: e.target.value }))} />
                    </div>
                  </div>

                  <button type="submit" disabled={loading}
                    className="btn-blush w-full justify-center py-4 disabled:opacity-50">
                    {loading ? 'Submitting...' : 'Submit Application'}
                    <Sparkles size={14} />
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
