import { Award, Users, Calendar, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: Calendar, value: '15+', label: 'Years of Experience' },
  { icon: Users, value: '5,000+', label: 'Happy Customers' },
  { icon: ThumbsUp, value: '4.7', label: 'Average Rating' },
  { icon: Award, value: '277', label: 'Verified Reviews' },
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-navy-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-amber-500 font-semibold text-sm tracking-wider uppercase mb-3 block">
              About Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-warm-50 mb-6">
              Jacksonville&rsquo;s Most Reliable Handyman Team
            </h2>
            <div className="space-y-4 text-warm-400 leading-relaxed">
              <p>
                The Honey Do Service is a nationally franchised handyman company
                providing professional home repair and improvement services to
                homeowners throughout Jacksonville, FL and surrounding areas.
              </p>
              <p>
                Our skilled craftsmen are background-checked, insured, and
                trained to handle everything from minor fixes to major renovations.
                We show up on time, keep your home clean, and stand behind our work.
              </p>
              <p>
                Whether it&rsquo;s a leaky faucet, a deck that needs building, or a
                room that needs painting &mdash; consider it done. That&rsquo;s the
                Honey Do promise.
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="animate-scale-in bg-navy-800/60 border border-navy-700/40 rounded-2xl p-6 text-center hover:border-amber-500/30 transition-colors"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-11 h-11 bg-amber-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-5 h-5 text-amber-500" />
                </div>
                <p className="font-serif text-3xl text-amber-500 mb-1">{stat.value}</p>
                <p className="text-sm text-warm-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
