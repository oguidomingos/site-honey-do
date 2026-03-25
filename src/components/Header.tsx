import { useState } from 'react'
import { Phone, Menu, X, Wrench } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-navy-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center group-hover:bg-amber-600 transition-colors">
              <Wrench className="w-5 h-5 text-navy-950" />
            </div>
            <div className="hidden sm:block">
              <span className="font-serif text-lg text-warm-50 leading-tight block">The Honey Do Service</span>
              <span className="text-[11px] text-warm-400 tracking-wider uppercase">Jacksonville, FL</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-warm-300 hover:text-amber-500 transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+19042905700"
              className="hidden sm:inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors"
            >
              <Phone className="w-4 h-4" />
              (904) 290-5700
            </a>
            <a
              href="tel:+19042905700"
              className="sm:hidden flex items-center justify-center w-10 h-10 bg-amber-500 hover:bg-amber-600 rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5 text-navy-950" />
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden flex items-center justify-center w-10 h-10 text-warm-300 hover:text-amber-500 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-900/95 backdrop-blur-md border-t border-navy-700/50 animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-warm-200 hover:text-amber-500 hover:bg-navy-800/50 px-4 py-3 rounded-lg transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
