import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { supabase } from '@/lib/supabase'
import { MapPin, Star, Clock, DollarSign, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import type { Dentist } from '@/lib/supabase'

async function getDentists(): Promise<Dentist[]> {
  const { data, error } = await supabase
    .from('dentists')
    .select('*')
    .eq('available', true)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching dentists:', error)
    return []
  }
  return data || []
}

// Fallback dentists for demo
const DEMO_DENTISTS: Dentist[] = [
  {
    id: '1', name: 'Dr. Sarah Chen', practice_name: 'Radiant Smiles Dental',
    email: 'sarah@radiantsmiles.com', phone: '(415) 555-0101',
    city: 'San Francisco', state: 'CA', zip: '94102',
    bio: 'Specializing in cosmetic dentistry for over 12 years. I bring joy to weddings by ensuring every smile is picture-perfect on your special day.',
    services: ['Professional LED Whitening', 'Sensitive Teeth Whitening', 'Group Package Sessions'],
    price_per_session: 175, travel_radius_miles: 30, available: true, created_at: '',
  },
  {
    id: '2', name: 'Dr. Marcus Webb', practice_name: 'Elite Dental Studio',
    email: 'marcus@elitedental.com', phone: '(415) 555-0202',
    city: 'Oakland', state: 'CA', zip: '94601',
    bio: 'Award-winning cosmetic dentist passionate about transforming smiles. On-site whitening specialist with portable professional-grade equipment.',
    services: ['Professional LED Whitening', 'Custom Tray Whitening'],
    price_per_session: 150, travel_radius_miles: 25, available: true, created_at: '',
  },
  {
    id: '3', name: 'Dr. Priya Sharma', practice_name: 'Luminary Dental',
    email: 'priya@luminarydental.com', phone: '(510) 555-0303',
    city: 'Berkeley', state: 'CA', zip: '94710',
    bio: 'Creating brighter smiles for over 8 years. I love being part of wedding celebrations and making every guest feel confident and beautiful.',
    services: ['Professional LED Whitening', 'Pre-Wedding Consultations', 'Group Package Sessions'],
    price_per_session: 160, travel_radius_miles: 35, available: true, created_at: '',
  },
  {
    id: '4', name: 'Dr. James Okafor', practice_name: 'Prestige Dental Care',
    email: 'james@prestige.com', phone: '(310) 555-0404',
    city: 'Los Angeles', state: 'CA', zip: '90001',
    bio: 'Hollywood-area dentist with 15+ years in cosmetic dentistry. Known for precision whitening treatments tailored to each client\'s unique smile.',
    services: ['Professional LED Whitening', 'Custom Tray Whitening', 'Sensitive Teeth Whitening'],
    price_per_session: 200, travel_radius_miles: 40, available: true, created_at: '',
  },
  {
    id: '5', name: 'Dr. Natalie Russo', practice_name: 'Bianco Dental',
    email: 'natalie@bianco.com', phone: '(312) 555-0505',
    city: 'Chicago', state: 'IL', zip: '60601',
    bio: 'Passionate about creating perfect wedding smiles. My portable whitening suite brings the clinical experience directly to your celebration.',
    services: ['Professional LED Whitening', 'Group Package Sessions', 'Pre-Wedding Consultations'],
    price_per_session: 145, travel_radius_miles: 20, available: true, created_at: '',
  },
  {
    id: '6', name: 'Dr. Lucas Park', practice_name: 'Azure Dental Studio',
    email: 'lucas@azuredental.com', phone: '(212) 555-0606',
    city: 'New York', state: 'NY', zip: '10001',
    bio: 'NYC\'s leading on-site whitening specialist. I\'ve served over 300 weddings across the tri-state area with consistent 5-star results.',
    services: ['Professional LED Whitening', 'Sensitive Teeth Whitening', 'Custom Tray Whitening', 'Group Package Sessions'],
    price_per_session: 220, travel_radius_miles: 30, available: true, created_at: '',
  },
]

const INITIALS_COLORS = [
  'bg-blush-400/20 text-blush-600',
  'bg-sage-400/20 text-sage-600',
  'bg-gold-400/20 text-gold-500',
  'bg-dark-700/10 text-dark-700',
]

export default async function DirectoryPage() {
  let dentists = await getDentists()
  if (dentists.length === 0) dentists = DEMO_DENTISTS

  return (
    <>
      <Nav />
      <main className="pt-16">
        {/* Hero */}
        <section className="py-16 bg-ivory-100 border-b border-ivory-200">
          <div className="max-w-7xl mx-auto px-6">
            <p className="section-subtitle mb-3">Our Network</p>
            <h1 className="section-title mb-2">Find your wedding dentist</h1>
            <p className="font-body text-dark-700/50 text-sm mt-4 max-w-xl">
              Browse our vetted network of cosmetic dentists available for on-site whitening at your venue.
            </p>
          </div>
        </section>

        {/* Directory */}
        <section className="py-16 bg-ivory-50">
          <div className="max-w-7xl mx-auto px-6">
            <p className="font-body text-xs text-dark-700/40 mb-8">{dentists.length} dentists available</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dentists.map((dentist, i) => {
                const colorClass = INITIALS_COLORS[i % INITIALS_COLORS.length]
                const initials = dentist.name.split(' ').filter(Boolean).slice(-2).map(n => n[0]).join('')

                return (
                  <div key={dentist.id} className="card group cursor-pointer">
                    {/* Header */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center font-display text-xl font-medium flex-shrink-0 ${colorClass}`}>
                        {initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-xl font-medium text-dark-900 truncate">{dentist.name}</h3>
                        <p className="font-body text-xs text-dark-700/50 truncate">{dentist.practice_name}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, j) => (
                            <Star key={j} size={10} className="text-gold-400 fill-gold-400" />
                          ))}
                          <span className="font-body text-xs text-dark-700/40 ml-1">5.0</span>
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={12} className="text-blush-500 flex-shrink-0" />
                        <span className="font-body text-xs text-dark-700/60">{dentist.city}, {dentist.state} · {dentist.travel_radius_miles} mi radius</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign size={12} className="text-sage-500 flex-shrink-0" />
                        <span className="font-body text-xs text-dark-700/60">${dentist.price_per_session} per session</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={12} className="text-gold-500 flex-shrink-0" />
                        <span className="font-body text-xs text-dark-700/60">45–60 min per session</span>
                      </div>
                    </div>

                    {/* Bio */}
                    {dentist.bio && (
                      <p className="font-body text-xs text-dark-700/50 leading-relaxed mb-4 line-clamp-2">{dentist.bio}</p>
                    )}

                    {/* Services */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {dentist.services?.slice(0, 3).map(s => (
                        <span key={s} className="bg-ivory-100 text-dark-700/50 text-xs font-body px-2 py-1 border border-ivory-200">
                          {s}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/booking?dentist=${dentist.id}&name=${encodeURIComponent(dentist.name)}&price=${dentist.price_per_session}`}
                      className="w-full flex items-center justify-center gap-2 bg-dark-900 text-ivory-50 py-3 text-xs font-body font-medium tracking-wide hover:bg-dark-700 transition-colors group-hover:bg-dark-700"
                    >
                      Book This Dentist
                      <ChevronRight size={12} />
                    </Link>
                  </div>
                )
              })}
            </div>

            {/* Join CTA */}
            <div className="mt-16 bg-dark-900 p-10 text-center">
              <p className="font-display text-3xl font-light italic text-ivory-50 mb-3">Are you a dentist?</p>
              <p className="font-body text-sm text-ivory-100/50 mb-6">Join our network and start earning from weddings in your area.</p>
              <Link href="/dentists" className="btn-blush">Apply to Join</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
