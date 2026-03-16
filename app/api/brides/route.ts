import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const admin = supabaseAdmin()

    const { data, error } = await admin
      .from('brides')
      .upsert(body, { onConflict: 'email' })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ bride: data }, { status: 201 })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const email = searchParams.get('email')

  try {
    const admin = supabaseAdmin()
    let query = admin.from('brides').select('*')
    if (email) query = query.eq('email', email)

    const { data, error } = await query
    if (error) throw error
    return NextResponse.json({ brides: data })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
