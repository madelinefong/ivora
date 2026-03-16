'use client'
import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-ivory-50/90 backdrop-blur-sm border-b border-ivory-200">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Sparkles size={16} className="text-gold-400" />
          <span className="font-display text-2xl font-medium tracking-wider text-dark-900">IVORA</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/directory" className="nav-link">Find a Dentist</Link>
          <Link href="/brides" className="nav-link">For Couples</Link>
          <Link href="/dentists" className="nav-link">For Dentists</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/booking" className="btn-primary py-2.5 px-6 text-xs">
            Book Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-1 text-dark-900"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-ivory-50 border-t border-ivory-200 px-6 py-6 flex flex-col gap-4">
          <Link href="/directory" className="nav-link text-base" onClick={() => setOpen(false)}>Find a Dentist</Link>
          <Link href="/brides" className="nav-link text-base" onClick={() => setOpen(false)}>For Couples</Link>
          <Link href="/dentists" className="nav-link text-base" onClick={() => setOpen(false)}>For Dentists</Link>
          <Link href="/booking" className="btn-primary mt-2" onClick={() => setOpen(false)}>Book Now</Link>
        </div>
      )}
    </nav>
  )
}
