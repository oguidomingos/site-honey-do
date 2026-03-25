import { Hammer, Home, Axe, Droplets, Zap, PaintBucket } from 'lucide-react'

const services = [
  {
    icon: Hammer,
    title: 'General Repairs',
    description: 'Drywall patching, fixture installation, door adjustments, and all those small fixes that make a big difference in your home.',
    items: ['Drywall Repair', 'Fixtures', 'Doors & Hardware'],
  },
  {
    icon: Home,
    title: 'Home Improvements',
    description: 'Custom shelving, trim work, crown molding, and upgrades that add value and beauty to your living spaces.',
    items: ['Shelving', 'Trim & Molding', 'Custom Upgrades'],
  },
  {
    icon: Axe,
    title: 'Carpentry',
    description: 'Expert deck building, fence installation, framing, and structural woodwork built to last for years.',
    items: ['Decks', 'Fences', 'Framing'],
  },
  {
    icon: Droplets,
    title: 'Plumbing Repairs',
    description: 'Faucet repairs, toilet fixes, pipe work, and drainage solutions to keep your water flowing smoothly.',
    items: ['Faucets', 'Toilets', 'Pipe Repairs'],
  },
  {
    icon: Zap,
    title: 'Electrical',
    description: 'Outlet installation, light fixture mounting, ceiling fan setup, and safe electrical improvements.',
    items: ['Outlets', 'Light Fixtures', 'Ceiling Fans'],
  },
  {
    icon: PaintBucket,
    title: 'Painting & Drywall',
    description: 'Interior and exterior painting, drywall finishing, and surface preparation for a flawless finish every time.',
    items: ['Interior Painting', 'Exterior Painting', 'Drywall Finishing'],
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-500 font-semibold text-sm tracking-wider uppercase mb-3 block">
            What We Do
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-warm-50 mb-4">
            Professional Handyman Services
          </h2>
          <p className="text-warm-400 text-lg">
            No job too small. We bring expert craftsmanship to every project,
            from quick repairs to complete home improvements.
          </p>
        </div>

        {/* Service grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="animate-fade-in-up group bg-navy-900/60 border border-navy-700/40 rounded-2xl p-7 hover:border-amber-500/30 hover:bg-navy-800/50 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition-colors">
                <service.icon className="w-6 h-6 text-amber-500" />
              </div>
              <h3 className="font-serif text-xl text-warm-50 mb-3">{service.title}</h3>
              <p className="text-warm-400 text-sm leading-relaxed mb-4">{service.description}</p>
              <div className="flex flex-wrap gap-2">
                {service.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-medium text-amber-500/80 bg-amber-500/8 px-3 py-1 rounded-full border border-amber-500/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
