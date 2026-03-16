-- IVORA Database Schema
-- Run this in your Supabase SQL editor

-- Dentists table
CREATE TABLE IF NOT EXISTS dentists (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  practice_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  zip TEXT NOT NULL,
  bio TEXT,
  services TEXT[] DEFAULT ARRAY['Teeth Whitening'],
  price_per_session DECIMAL(10,2) NOT NULL DEFAULT 150.00,
  travel_radius_miles INTEGER DEFAULT 25,
  available BOOLEAN DEFAULT true,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Brides table
CREATE TABLE IF NOT EXISTS brides (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  partner_name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  wedding_date DATE NOT NULL,
  venue_name TEXT NOT NULL,
  venue_address TEXT NOT NULL,
  venue_city TEXT NOT NULL,
  venue_state TEXT NOT NULL,
  guest_count INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  bride_id UUID REFERENCES brides(id) ON DELETE CASCADE,
  dentist_id UUID REFERENCES dentists(id) ON DELETE CASCADE,
  wedding_date DATE NOT NULL,
  venue_name TEXT NOT NULL,
  venue_address TEXT NOT NULL,
  session_count INTEGER NOT NULL DEFAULT 1,
  total_price DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  stripe_payment_intent_id TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE dentists ENABLE ROW LEVEL SECURITY;
ALTER TABLE brides ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Public read policies for dentists directory
CREATE POLICY "Dentists are publicly viewable" ON dentists
  FOR SELECT USING (available = true);

CREATE POLICY "Anyone can insert a dentist" ON dentists
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert a bride" ON brides
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can insert a booking" ON bookings
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Anyone can view bookings" ON bookings
  FOR SELECT USING (true);

CREATE POLICY "Anyone can update bookings" ON bookings
  FOR UPDATE USING (true);

-- Sample dentist data
INSERT INTO dentists (name, practice_name, email, phone, city, state, zip, bio, price_per_session, travel_radius_miles) VALUES
  ('Dr. Sarah Chen', 'Radiant Smiles Dental', 'sarah@radiantsmiles.com', '(415) 555-0101', 'San Francisco', 'CA', '94102', 'Specializing in cosmetic dentistry for over 12 years. I bring joy to weddings by ensuring every smile is picture-perfect on your special day.', 175.00, 30),
  ('Dr. Marcus Webb', 'Elite Dental Studio', 'marcus@elitedental.com', '(415) 555-0202', 'Oakland', 'CA', '94601', 'Award-winning cosmetic dentist passionate about transforming smiles. On-site whitening specialist with portable professional-grade equipment.', 150.00, 25),
  ('Dr. Priya Sharma', 'Luminary Dental', 'priya@luminarydental.com', '(510) 555-0303', 'Berkeley', 'CA', '94710', 'Creating brighter smiles for over 8 years. I love being part of wedding celebrations and making every guest feel confident.', 160.00, 35);
