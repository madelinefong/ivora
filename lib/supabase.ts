import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side admin client
export const supabaseAdmin = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  return createClient(supabaseUrl, serviceRoleKey)
}

export type Dentist = {
  id: string
  name: string
  practice_name: string
  email: string
  phone: string
  city: string
  state: string
  zip: string
  bio: string
  services: string[]
  price_per_session: number
  travel_radius_miles: number
  available: boolean
  avatar_url?: string
  created_at: string
}

export type Bride = {
  id: string
  name: string
  partner_name: string
  email: string
  phone: string
  wedding_date: string
  venue_name: string
  venue_address: string
  venue_city: string
  venue_state: string
  guest_count: number
  created_at: string
}

export type Booking = {
  id: string
  bride_id: string
  dentist_id: string
  wedding_date: string
  venue_name: string
  venue_address: string
  session_count: number
  total_price: number
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  stripe_payment_intent_id?: string
  notes?: string
  created_at: string
  dentist?: Dentist
  bride?: Bride
}
