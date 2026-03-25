import { Phone, Star, Shield, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(245,158,11,0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Gradient accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl">
          {/* Rating badge */}
          <div className="animate-fade-in-up inline-flex items-center gap-2 bg-navy-800/80 border border-navy-700/50 rounded-full px-4 py-2 mb-8">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i < 4 ? 'fill-amber-500 text-amber-500' : i === 4 ? 'fill-amber-500/70 text-amber-500/70' : 'text-navy-600'}`}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-warm-100">4.7</span>
            <span className="text-sm text-warm-400">from 277 reviews</span>
          </div>

          {/* Heading */}
          <h1 className="animate-fade-in-up delay-100 font-serif text-4xl sm:text-5xl lg:text-6xl text-warm-50 leading-[1.1] mb-6">
            Jacksonville&rsquo;s Trusted
            <span className="text-amber-500 block">Handyman Service</span>
          </h1>

          {/* Subheading */}
          <p className="animate-fade-in-up delay-200 text-lg sm:text-xl text-warm-400 max-w-xl mb-10 leading-relaxed">
            From minor repairs to major improvements &mdash; we handle your entire
            honey-do list with professional craftsmanship and reliable service.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+19042905700"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg shadow-amber-500/20"
            >
              <Phone className="w-5 h-5" />
              Call (904) 290-5700
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-navy-600 hover:border-amber-500/50 text-warm-200 hover:text-amber-500 font-semibold text-lg px-8 py-4 rounded-xl transition-colors"
            >
              View Our Services
            </a>
          </div>

          {/* Trust badges */}
          <div className="animate-fade-in-up delay-500 mt-14 flex flex-wrap gap-6 sm:gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-amber-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-warm-100">Licensed &amp; Insured</p>
                <p className="text-xs text-warm-500">Full coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-500" />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-warm-100">Same-Day Service</p>
                <p className="text-xs text-warm-500">When available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
