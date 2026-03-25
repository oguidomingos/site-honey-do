import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-amber-500 to-amber-600 rounded-3xl p-10 sm:p-16 overflow-hidden text-center">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.2) 1px, transparent 0)',
              backgroundSize: '24px 24px'
            }} />
          </div>

          <div className="relative">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy-950 mb-4">
              Ready to Check Off Your List?
            </h2>
            <p className="text-navy-950/70 text-lg max-w-xl mx-auto mb-10">
              Call today for a free estimate. No job is too small for our expert
              handyman team in Jacksonville.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+19042905700"
                className="inline-flex items-center justify-center gap-2 bg-navy-950 hover:bg-navy-900 text-amber-500 font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5" />
                (904) 290-5700
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 bg-amber-700/30 hover:bg-amber-700/50 text-navy-950 font-semibold text-lg px-8 py-4 rounded-xl transition-colors border-2 border-navy-950/20"
              >
                Our Services
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
