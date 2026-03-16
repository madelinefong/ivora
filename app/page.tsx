import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { Sparkles, Star, MapPin, Clock, Shield, ChevronRight, Check } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="min-h-screen flex items-center relative overflow-hidden pt-16"
          style={{ background: 'linear-gradient(135deg, #FDFBF7 0%, #FAF6ED 40%, #F5EDDB 70%, #EFE3C9 100%)' }}>
          {/* Decorative circles */}
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-blush-400/10 blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-sage-400/10 blur-3xl translate-y-1/3 -translate-x-1/4" />
          <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-gold-400/8 blur-2xl" />

          <div className="max-w-7xl mx-auto px-6 py-24 relative">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-8 opacity-0 animate-fade-up animate-delay-1">
                <div className="flex items-center gap-1.5 bg-gold-300/40 border border-gold-400/30 px-3 py-1.5 rounded-full">
                  <Sparkles size={12} className="text-gold-500" />
                  <span className="font-body text-xs tracking-widest uppercase text-gold-500 font-medium">Wedding Day Confidence</span>
                </div>
              </div>

              <h1 className="font-display text-6xl md:text-8xl font-light italic text-dark-900 leading-[1.05] mb-6 opacity-0 animate-fade-up animate-delay-2">
                Your perfect<br />
                <em className="text-blush-500">smile</em> begins<br />
                at the venue.
              </h1>

              <p className="font-body text-lg text-dark-700/60 leading-relaxed mb-10 max-w-xl opacity-0 animate-fade-up animate-delay-3">
                IVORA connects couples with certified local dentists who travel to your wedding venue for professional on-site teeth whitening — so every smile in your photos is picture-perfect.
              </p>

              <div className="flex flex-wrap gap-4 opacity-0 animate-fade-up animate-delay-4">
                <Link href="/booking" className="btn-blush">
                  Book a Dentist
                  <ChevronRight size={14} />
                </Link>
                <Link href="/directory" className="btn-secondary">
                  Browse Dentists
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center gap-6 mt-12 opacity-0 animate-fade-up animate-delay-5">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <span className="font-body text-xs text-dark-700/50">4.9 from 200+ weddings</span>
                </div>
                <div className="w-px h-4 bg-dark-900/15" />
                <div className="flex items-center gap-2">
                  <Shield size={12} className="text-sage-500" />
                  <span className="font-body text-xs text-dark-700/50">Licensed & insured dentists</span>
                </div>
                <div className="w-px h-4 bg-dark-900/15" />
                <div className="flex items-center gap-2">
                  <MapPin size={12} className="text-blush-500" />
                  <span className="font-body text-xs text-dark-700/50">Available in 50+ cities</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating card */}
          <div className="absolute right-8 bottom-1/4 hidden lg:block opacity-0 animate-fade-in animate-delay-5">
            <div className="bg-white/80 backdrop-blur-sm border border-ivory-200 p-5 shadow-[var(--shadow-medium)] max-w-[240px]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blush-400/20 flex items-center justify-center">
                  <Sparkles size={14} className="text-blush-500" />
                </div>
                <div>
                  <p className="font-body font-medium text-sm text-dark-900">Session booked!</p>
                  <p className="font-body text-xs text-dark-700/50">2 guests at The Ritz</p>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-sage-400/10 px-3 py-2">
                <Check size={12} className="text-sage-500" />
                <span className="font-body text-xs text-sage-600">Dr. Sarah Chen confirmed</span>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-28 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="section-subtitle mb-3">The Process</p>
              <h2 className="section-title">How IVORA works</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '01',
                  title: 'Browse & Choose',
                  desc: 'Explore our directory of verified local dentists. Filter by location, price, and availability for your wedding date.',
                  icon: '🔍',
                },
                {
                  step: '02',
                  title: 'Book & Pay',
                  desc: 'Select your sessions, enter your venue details, and securely pay online. Your dentist will confirm within 24 hours.',
                  icon: '📅',
                },
                {
                  step: '03',
                  title: 'Smile & Celebrate',
                  desc: 'On your wedding day, your dentist arrives at the venue with all equipment. Guests leave glowing — and so do you.',
                  icon: '✨',
                },
              ].map((item) => (
                <div key={item.step} className="relative">
                  <div className="font-display text-8xl font-light italic text-ivory-200 absolute -top-4 -left-2 select-none pointer-events-none">
                    {item.step}
                  </div>
                  <div className="relative pt-8 pl-4">
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h3 className="font-display text-2xl font-medium text-dark-900 mb-3">{item.title}</h3>
                    <p className="font-body text-sm text-dark-700/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-28 bg-ivory-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="section-subtitle mb-4">What We Offer</p>
                <h2 className="section-title mb-6">Professional whitening,<br />at your venue.</h2>
                <p className="font-body text-dark-700/60 leading-relaxed mb-8">
                  Our partner dentists bring clinical-grade whitening technology directly to your wedding venue. No clinic visits, no scheduling conflicts — just radiant smiles on your most important day.
                </p>
                <div className="space-y-4">
                  {[
                    'Professional LED whitening in 45–60 minutes',
                    'Safe for sensitive teeth — customized treatments',
                    'Book for the wedding party, family, or all guests',
                    'Licensed & insured cosmetic dentists only',
                    'All equipment transported & set up on-site',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-sage-400/20 flex items-center justify-center mt-0.5 flex-shrink-0">
                        <Check size={10} className="text-sage-600" />
                      </div>
                      <span className="font-body text-sm text-dark-700/70">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10 flex gap-4">
                  <Link href="/booking" className="btn-primary">Book a Session</Link>
                  <Link href="/directory" className="btn-secondary">View Dentists</Link>
                </div>
              </div>

              <div className="relative">
                {/* Pricing cards */}
                <div className="space-y-4">
                  {[
                    { title: 'Couple Package', price: '$299', desc: 'Bride + partner, 1 session each', highlight: true },
                    { title: 'Bridal Party', price: '$199', desc: 'Per person, 4+ sessions', highlight: false },
                    { title: 'Guest Upgrade', price: '$149', desc: 'Individual session add-on', highlight: false },
                  ].map((pkg) => (
                    <div
                      key={pkg.title}
                      className={`p-6 border ${pkg.highlight
                        ? 'bg-dark-900 border-dark-900 text-ivory-50'
                        : 'bg-white border-ivory-200 text-dark-900'
                        }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`font-display text-xl font-medium ${pkg.highlight ? 'text-ivory-50' : 'text-dark-900'}`}>
                            {pkg.title}
                          </p>
                          <p className={`font-body text-xs mt-1 ${pkg.highlight ? 'text-ivory-100/50' : 'text-dark-700/50'}`}>
                            {pkg.desc}
                          </p>
                        </div>
                        <div>
                          <span className={`font-display text-3xl font-light ${pkg.highlight ? 'text-gold-300' : 'text-dark-900'}`}>
                            {pkg.price}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="font-body text-xs text-dark-700/40 mt-4 text-center">* Prices vary by dentist and location</p>
              </div>
            </div>
          </div>
        </section>

        {/* For Dentists CTA */}
        <section className="py-20 bg-dark-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #E8D5A3 0%, transparent 60%), radial-gradient(circle at 80% 20%, #E8A598 0%, transparent 50%)' }} />
          <div className="max-w-7xl mx-auto px-6 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="section-subtitle text-ivory-100/30 mb-4">For Dental Professionals</p>
                <h2 className="font-display text-4xl md:text-5xl font-light italic text-ivory-50 leading-tight mb-6">
                  Grow your practice with wedding season income.
                </h2>
                <p className="font-body text-sm text-ivory-100/50 leading-relaxed mb-8">
                  Join IVORA as a partner dentist. Get discovered by couples in your area, set your own rates, and earn premium income at weekend events. Average partner earns $800–2,400 per event.
                </p>
                <Link href="/dentists" className="btn-blush">
                  Apply as a Dentist
                  <ChevronRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Avg. earnings / event', value: '$1,200' },
                  { label: 'Active dentists', value: '180+' },
                  { label: 'Weddings served', value: '2,400+' },
                  { label: 'Cities covered', value: '50+' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-dark-800 border border-ivory-100/10 p-6">
                    <p className="font-display text-4xl font-light text-gold-300 mb-1">{stat.value}</p>
                    <p className="font-body text-xs text-ivory-100/40 tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-28 bg-ivory-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="section-subtitle mb-3">Stories</p>
              <h2 className="section-title">Brides who glowed</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  name: 'Amara & James',
                  venue: 'The Ritz Carlton, San Francisco',
                  text: 'We had Dr. Chen come to our venue the morning of our wedding. The whole bridal party got whitened — the photos are stunning. Worth every penny.',
                  date: 'September 2025',
                },
                {
                  name: 'Sofia & Diego',
                  venue: 'Napa Valley Estate',
                  text: 'I was nervous about the idea, but the experience was so professional. My smile looked incredible and I felt so confident walking down the aisle.',
                  date: 'October 2025',
                },
                {
                  name: 'Emily & Tyler',
                  venue: 'The Biltmore, LA',
                  text: 'We booked sessions for our entire wedding party of 8. The dentist arrived early, set up quickly, and everyone was done before the ceremony. Flawless.',
                  date: 'November 2025',
                },
              ].map((t) => (
                <div key={t.name} className="bg-white border border-ivory-200 p-8">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="text-gold-400 fill-gold-400" />
                    ))}
                  </div>
                  <p className="font-body text-sm text-dark-700/70 leading-relaxed mb-6 italic">"{t.text}"</p>
                  <div>
                    <p className="font-display font-medium text-dark-900">{t.name}</p>
                    <p className="font-body text-xs text-dark-700/40 mt-0.5">{t.venue} · {t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-28 bg-white">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <p className="section-subtitle mb-3">Questions</p>
              <h2 className="section-title">Everything you need to know</h2>
            </div>
            <div className="space-y-0 divide-y divide-ivory-200">
              {[
                {
                  q: 'How far in advance should I book?',
                  a: 'We recommend booking 4–8 weeks before your wedding to ensure your preferred dentist is available on your date.',
                },
                {
                  q: 'Is on-site whitening as effective as in-clinic?',
                  a: 'Yes! Our dentists bring professional-grade LED whitening equipment that delivers the same results as an in-clinic visit — typically 4–8 shades brighter.',
                },
                {
                  q: 'What space does the dentist need at the venue?',
                  a: 'A private room or quiet corner with a chair and access to a standard power outlet is all that\'s needed. Most venues have ideal spaces for this.',
                },
                {
                  q: 'Can guests with sensitive teeth participate?',
                  a: 'Absolutely. Our dentists customize each treatment and have options specifically formulated for sensitive teeth.',
                },
                {
                  q: 'What if I need to cancel or reschedule?',
                  a: 'Full refunds are available up to 14 days before your event. Within 14 days, a 50% credit is issued toward a future booking.',
                },
              ].map((item) => (
                <div key={item.q} className="py-6">
                  <p className="font-body font-medium text-dark-900 mb-2">{item.q}</p>
                  <p className="font-body text-sm text-dark-700/60 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-blush-500 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #FDFBF7 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1A1614 0%, transparent 50%)' }} />
          <div className="max-w-3xl mx-auto px-6 text-center relative">
            <Sparkles size={24} className="text-white/60 mx-auto mb-6" />
            <h2 className="font-display text-5xl md:text-6xl font-light italic text-white leading-tight mb-6">
              Ready to shine on your big day?
            </h2>
            <p className="font-body text-white/70 mb-10 leading-relaxed">
              Join hundreds of couples who've made radiant smiles part of their wedding experience.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/booking" className="bg-white text-blush-600 inline-flex items-center gap-2 px-8 py-3.5 font-body font-medium text-sm tracking-wide hover:bg-ivory-100 transition-colors">
                Book Your Session
                <ChevronRight size={14} />
              </Link>
              <Link href="/directory" className="border border-white/50 text-white inline-flex items-center gap-2 px-8 py-3.5 font-body font-medium text-sm tracking-wide hover:bg-white/10 transition-colors">
                Browse Dentists
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
