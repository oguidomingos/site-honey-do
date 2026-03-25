import { Wrench, Phone, MapPin, Clock } from 'lucide-react'

const serviceLinks = [
  'General Repairs',
  'Home Improvements',
  'Carpentry',
  'Plumbing Repairs',
  'Electrical',
  'Painting & Drywall',
]

export default function Footer() {
  return (
    <footer className="bg-navy-900/60 border-t border-navy-700/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-amber-500 rounded-lg flex items-center justify-center">
                <Wrench className="w-5 h-5 text-navy-950" />
              </div>
              <div>
                <span className="font-serif text-lg text-warm-50 leading-tight block">Honey Do Service</span>
              </div>
            </div>
            <p className="text-warm-400 text-sm leading-relaxed">
              Professional handyman services for Jacksonville homeowners.
              Licensed, insured, and ready to help.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-warm-100 font-semibold text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a href="#services" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-warm-100 font-semibold text-sm uppercase tracking-wider mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <a href="tel:+19042905700" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">
                  (904) 290-5700
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-warm-400 text-sm">Jacksonville, FL</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                <span className="text-warm-400 text-sm">Mon&ndash;Fri: 8AM&ndash;5PM</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-warm-100 font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">Services</a>
              </li>
              <li>
                <a href="#about" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">About Us</a>
              </li>
              <li>
                <a href="#reviews" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">Reviews</a>
              </li>
              <li>
                <a href="#faq" className="text-warm-400 hover:text-amber-500 text-sm transition-colors">FAQ</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-navy-700/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-warm-500 text-sm">
            &copy; {new Date().getFullYear()} The Honey Do Service, Inc. All rights reserved.
          </p>
          <p className="text-warm-500 text-xs">
            Jacksonville, FL &bull; Handyman Services
          </p>
        </div>
      </div>
    </footer>
  )
}
