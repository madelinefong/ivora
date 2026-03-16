import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const brideId = searchParams.get('bride_id')
  const dentistId = searchParams.get('dentist_id')

  try {
    const admin = supabaseAdmin()
    let query = admin
      .from('bookings')
      .select(`
        *,
        dentist:dentists(*),
        bride:brides(*)
      `)

    if (brideId) query = query.eq('bride_id', brideId)
    if (dentistId) query = query.eq('dentist_id', dentistId)

    const { data, error } = await query.order('created_at', { ascending: false })
    if (error) throw error
    return NextResponse.json({ bookings: data })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const admin = supabaseAdmin()

    const { data, error } = await admin
      .from('bookings')
      .insert(body)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ booking: data }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, ...updates } = await req.json()
    const admin = supabaseAdmin()

    const { data, error } = await admin
      .from('bookings')
      .update(updates)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ booking: data })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
