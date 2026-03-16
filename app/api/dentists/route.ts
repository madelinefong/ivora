import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const city = searchParams.get('city')
  const state = searchParams.get('state')
  const maxPrice = searchParams.get('maxPrice')

  try {
    const admin = supabaseAdmin()
    let query = admin
      .from('dentists')
      .select('*')
      .eq('available', true)

    if (city) query = query.ilike('city', `%${city}%`)
    if (state) query = query.eq('state', state.toUpperCase())
    if (maxPrice) query = query.lte('price_per_session', parseFloat(maxPrice))

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) throw error
    return NextResponse.json({ dentists: data })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const admin = supabaseAdmin()

    const { data, error } = await admin
      .from('dentists')
      .insert(body)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ dentist: data }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
