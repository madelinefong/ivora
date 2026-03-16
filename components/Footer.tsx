import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-ivory-100 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={16} className="text-gold-400" />
              <span className="font-display text-2xl font-medium tracking-wider">IVORA</span>
            </div>
            <p className="font-body text-sm text-ivory-100/50 leading-relaxed max-w-xs">
              Connecting couples with professional dentists for on-site teeth whitening at their wedding venue. Because every smile deserves to shine.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="section-subtitle text-ivory-100/30 mb-4">Services</p>
            <div className="flex flex-col gap-3">
              <Link href="/directory" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">Find a Dentist</Link>
              <Link href="/booking" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">Book a Session</Link>
              <Link href="/brides" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">Couples Sign Up</Link>
              <Link href="/dentists" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">Dentist Sign Up</Link>
            </div>
          </div>

          <div>
            <p className="section-subtitle text-ivory-100/30 mb-4">Company</p>
            <div className="flex flex-col gap-3">
              <Link href="/#how-it-works" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">How It Works</Link>
              <Link href="/#faq" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">FAQ</Link>
              <a href="mailto:hello@ivora.com" className="text-sm text-ivory-100/60 hover:text-ivory-100 transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="border-t border-ivory-100/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory-100/30 font-body">© 2026 IVORA. All rights reserved.</p>
          <p className="text-xs text-ivory-100/30 font-body italic font-display">Every smile, a masterpiece.</p>
        </div>
      </div>
    </footer>
  )
}
