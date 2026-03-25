import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'James M.',
    rating: 5,
    text: 'Excellent work on our kitchen remodel. The team was professional, on time, and the quality exceeded our expectations. Highly recommend!',
    service: 'Home Improvements',
  },
  {
    name: 'Sarah L.',
    rating: 5,
    text: 'Called about a plumbing emergency and they came out same day. Fixed the issue quickly and even spotted another potential problem. Great service!',
    service: 'Plumbing Repairs',
  },
  {
    name: 'Michael R.',
    rating: 5,
    text: 'Had them build a custom deck in our backyard. Incredible craftsmanship and attention to detail. Our neighbors keep asking who did it.',
    service: 'Carpentry',
  },
  {
    name: 'Patricia W.',
    rating: 4,
    text: 'Very professional painting crew. They prepped everything properly and the finish looks amazing. Fair pricing for the quality of work.',
    service: 'Painting & Drywall',
  },
  {
    name: 'David K.',
    rating: 5,
    text: 'I had a long list of small repairs that I kept putting off. They knocked it all out in one visit. Wish I had called sooner!',
    service: 'General Repairs',
  },
  {
    name: 'Linda H.',
    rating: 5,
    text: 'Installed ceiling fans and new light fixtures throughout the house. Clean work, everything looks perfect. Will definitely use again.',
    service: 'Electrical',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-amber-500 font-semibold text-sm tracking-wider uppercase mb-3 block">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-warm-50 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-warm-400 text-lg">
            Trusted by thousands of Jacksonville homeowners. Here&rsquo;s what
            they have to say about our work.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="animate-fade-in-up bg-navy-900/60 border border-navy-700/40 rounded-2xl p-7 hover:border-amber-500/20 transition-colors"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <Quote className="w-8 h-8 text-amber-500/20 mb-4" />
              <p className="text-warm-300 text-sm leading-relaxed mb-5">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center justify-between border-t border-navy-700/40 pt-4">
                <div>
                  <p className="text-warm-100 font-semibold text-sm">{review.name}</p>
                  <p className="text-warm-500 text-xs">{review.service}</p>
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-amber-500 text-amber-500' : 'text-navy-600'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
